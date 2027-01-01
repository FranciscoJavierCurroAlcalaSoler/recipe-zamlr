import { config, mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { createI18n, type Locale } from "vue-i18n";
import ZamlrNotice from "./ZamlrNotice.vue";

const REPOSITORY = "https://github.com/FranciscoJavierCurroAlcalaSoler/recipe-zamlr";

// Each test brings its own i18n plugin, with the warnings that the app has in development
config.global.plugins = [];

function mountNotice({ version = "develop", locale = "en-US" }: { version?: string; locale?: Locale } = {}) {
  const i18n = createI18n({
    legacy: false,
    locale,
    fallbackLocale: "en-US",
    fallbackWarn: true,
    missingWarn: true,
  });
  const wrapper = mount(ZamlrNotice, {
    global: {
      plugins: [i18n],
      mocks: { $appInfo: { version } },
    },
  });
  return { wrapper, i18n };
}

type Notice = ReturnType<typeof mountNotice>["wrapper"];

function link(wrapper: Notice, name: string) {
  const found = wrapper.findAll("a").find(a => a.text() === name);
  expect(found, `link "${name}"`).toBeDefined();
  return found!;
}

describe("ZamlrNotice", () => {
  const warn = vi.spyOn(console, "warn");

  beforeEach(() => {
    warn.mockClear();
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
  });

  test("links to Mealie and to our license", () => {
    const { wrapper } = mountNotice();
    expect(link(wrapper, "Mealie").attributes("href")).toBe("https://github.com/mealie-recipes/mealie");
    expect(link(wrapper, "AGPL-3.0").attributes("href")).toBe(`${REPOSITORY}/blob/main/LICENSE`);
  });

  test("links to the source of the exact version", () => {
    const { wrapper } = mountNotice({ version: "v3.33.0-zamlr.1" });
    expect(link(wrapper, "Source code").attributes("href")).toBe(`${REPOSITORY}/tree/v3.33.0-zamlr.1`);
  });

  test.each(["develop", "nightly", "e2e", "v3.33.0", "3.33.0-zamlr.1", "v3.33.0-zamlr.1/x", ""])(
    "links to the repository when the version is '%s'",
    (version) => {
      const { wrapper } = mountNotice({ version });
      expect(link(wrapper, "Source code").attributes("href")).toBe(REPOSITORY);
    },
  );

  test.each<[Locale, string, string]>([
    ["en-US", "Recipe Zamlr is based on Mealie · AGPL-3.0 · Source code", "Report a problem"],
    ["de-DE", "Recipe Zamlr basiert auf Mealie · AGPL-3.0 · Quellcode", "Problem melden"],
    ["es-ES", "Recipe Zamlr está basado en Mealie · AGPL-3.0 · Código fuente", "Informar de un problema"],
    ["fr-FR", "Recipe Zamlr is based on Mealie · AGPL-3.0 · Source code", "Report a problem"],
    ["en-GB", "Recipe Zamlr is based on Mealie · AGPL-3.0 · Source code", "Report a problem"],
  ])("shows its texts in %s", (locale, notice, report) => {
    const { wrapper } = mountNotice({ locale });
    const paragraphs = wrapper.findAll("p").map(p => p.text().replace(/\s+/g, " "));
    expect(paragraphs).toEqual([notice, report]);
  });

  test("follows a change of the language", async () => {
    const { wrapper, i18n } = mountNotice({ locale: "en-US" });
    i18n.global.locale.value = "de-DE";
    await wrapper.vm.$nextTick();
    expect(wrapper.text()).toContain("Recipe Zamlr basiert auf Mealie");
  });

  test("opens an email to our support address in the same tab", () => {
    const { wrapper } = mountNotice();
    const report = link(wrapper, "Report a problem");
    expect(report.attributes("href")).toBe("mailto:support@zamlr.com");
    expect(report.attributes("target")).toBeUndefined();
  });

  test("protects all links that open a new tab", () => {
    const { wrapper } = mountNotice();
    const newTab = wrapper.findAll("a[target=_blank]");
    expect(newTab).toHaveLength(3);
    for (const a of newTab) {
      expect(a.attributes("rel")).toBe("noopener");
    }
  });

  test("is not printed", () => {
    const { wrapper } = mountNotice();
    expect(wrapper.classes()).toContain("d-print-none");
  });
});
