import deDE from "~/lang/zamlr/de-DE.json";
import enUS from "~/lang/zamlr/en-US.json";
import esES from "~/lang/zamlr/es-ES.json";

/**
 * Translations of the texts that only Recipe Zamlr has. They follow the language of the app.
 * All other languages show English.
 */
export function useZamlrI18n() {
  const i18n = useI18n({
    useScope: "local",
    messages: { "en-US": enUS, "de-DE": deDE, "es-ES": esES },
  });

  // English is the expected fallback. vue-i18n ignores these two as options of `useI18n`: it takes the global values.
  i18n.missingWarn = false;
  i18n.fallbackWarn = false;

  return i18n;
}
