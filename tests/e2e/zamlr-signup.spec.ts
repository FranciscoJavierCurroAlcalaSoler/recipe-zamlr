import { test, expect } from '@playwright/test';

test('a new group is private unless the user unticks the checkbox', async ({ page }) => {
    await page.goto('/register');
    await page.getByText('Create a New Group').click();

    const keepPrivate = page.getByRole('checkbox', { name: 'Keep My Recipes Private' });
    await expect(keepPrivate).toBeChecked();

    await keepPrivate.uncheck();
    await expect(keepPrivate).not.toBeChecked();
});
