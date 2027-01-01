import { test, expect, Page } from '@playwright/test';

const username = "changeme@example.com"
const password = "MyPassword"
const repository = "https://github.com/FranciscoJavierCurroAlcalaSoler/recipe-zamlr"

async function expectNotice(page: Page) {
    const notice = page.locator('.zamlr-notice');
    await expect(notice).toHaveCount(1);
    await expect(notice).toContainText(/Recipe Zamlr is based on\s+Mealie\s+·\s+AGPL-3\.0\s+·\s+Source code/);
    // the e2e build is not a release, so it has no tag to link to
    await expect(notice.getByRole('link', { name: 'Source code' })).toHaveAttribute('href', repository);
    await expect(notice.getByRole('link', { name: 'Report a problem' })).toHaveAttribute('href', 'mailto:support@zamlr.com');
}

test('login page has our notice, name and icons', async ({ page }) => {
    await page.setViewportSize({ width: 1400, height: 1000 });
    await page.goto('/login');
    await expectNotice(page);
    await expect(page.locator('.zamlr-notice')).toBeInViewport({ ratio: 0.95 });

    await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute('content', 'Recipe Zamlr');

    const icons = page.locator('link[rel="icon"], link[rel="shortcut icon"], link[rel="apple-touch-icon"], link[rel="mask-icon"]');
    await expect(icons).toHaveCount(4);
    for (const icon of await icons.all()) {
        const href = await icon.getAttribute('href');
        expect(href).toMatch(/^\/zamlr\//);
        // unknown paths return the app itself, so check the type too
        const response = await page.request.get(href!);
        expect(response.headers()['content-type']).toMatch(/^image\//);
    }
});

test('error page has our notice', async ({ page }) => {
    await page.goto('/does-not-exist/at/all');
    await expect(page.getByText('404')).toBeVisible();
    await expectNotice(page);
});

for (const { name, width } of [{ name: 'desktop', width: 1400 }, { name: 'mobile', width: 400 }]) {
    test(`recipe pages have our notice (${name})`, async ({ page }) => {
        await page.setViewportSize({ width, height: 1000 });

        // logging in through the API sets the session cookie for the page as well
        const login = await page.request.post('/api/auth/token', { form: { username, password } });
        expect(login.ok()).toBeTruthy();

        const slug = await (await page.request.post('/api/recipes', { data: { name: `Zamlr Notice ${name}-${Date.now()}` } })).json();
        try {
            const recipe = await (await page.request.get(`/api/recipes/${slug}`)).json();
            const share = await (await page.request.post('/api/shared/recipes', { data: { recipeId: recipe.id } })).json();

            await page.goto('/g/home');
            if (name === 'mobile') {
                await expect(page.locator('.zamlr-notice')).not.toBeInViewport();
                await page.getByRole('banner').getByRole('button').first().click();
            }
            await expectNotice(page);
            await expect(page.getByRole('navigation').locator('.zamlr-notice')).toBeInViewport({ ratio: 0.95 });

            await page.goto(`/g/home/shared/r/${share.id}`);
            await expect(page.getByText(recipe.name).first()).toBeVisible();
            await expectNotice(page);

            await page.emulateMedia({ media: 'print' });
            await expect(page.locator('.zamlr-notice')).toBeHidden();
        }
        finally {
            await page.request.delete(`/api/recipes/${slug}`);
        }
    });
}
