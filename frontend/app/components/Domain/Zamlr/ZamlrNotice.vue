<template>
  <div class="zamlr-notice d-print-none text-body-small text-center px-4 py-2">
    <p>
      <i18n-t keypath="zamlr.notice.based-on" scope="parent">
        <template #mealie>
          <a :href="MEALIE_REPOSITORY_URL" target="_blank" rel="noopener">Mealie</a>
        </template>
      </i18n-t>
      ·
      <a :href="ZAMLR_LICENSE_URL" target="_blank" rel="noopener">AGPL-3.0</a>
      ·
      <a :href="getZamlrSourceUrl($appInfo.version)" target="_blank" rel="noopener">{{ t("zamlr.notice.source-code") }}</a>
    </p>
    <p>
      <a :href="`mailto:${ZAMLR_SUPPORT_EMAIL}`">{{ t("zamlr.notice.report-a-problem") }}</a>
    </p>
  </div>
</template>

<script setup lang="ts">
import { useZamlrI18n } from "~/composables/use-zamlr-i18n";
import {
  getZamlrSourceUrl,
  MEALIE_REPOSITORY_URL,
  ZAMLR_LICENSE_URL,
  ZAMLR_SUPPORT_EMAIL,
} from "~/lib/zamlr/links";

const { t } = useZamlrI18n();
</script>

<style scoped>
.zamlr-notice {
  color: rgba(var(--v-theme-on-background), 0.75);
  line-height: 1.75;
}

.zamlr-notice a {
  color: inherit;
  white-space: nowrap;
}

.zamlr-notice a:hover,
.zamlr-notice a:focus-visible {
  color: rgb(var(--v-theme-on-background));
}
</style>

<style>
/* Pages such as the login page fill the window. They leave room for the notice, so that it shows without a scroll. */
@media screen {
  .v-main:has(> .zamlr-notice) {
    display: flex;
    flex-direction: column;
  }

  .v-main:has(> .zamlr-notice) > :first-child {
    display: flex;
    flex: 1 0 auto;
    flex-direction: column;
  }

  .v-main:has(> .zamlr-notice) > :first-child > .fill-height {
    flex: 1 0 auto;
    min-height: 0;
  }
}
</style>
