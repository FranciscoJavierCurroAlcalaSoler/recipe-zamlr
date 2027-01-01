// All addresses of Recipe Zamlr are in this file. If you run your own fork, change them here.

export const ZAMLR_SITE_URL = "https://recipe.zamlr.com";
export const ZAMLR_REPOSITORY_URL = "https://github.com/FranciscoJavierCurroAlcalaSoler/recipe-zamlr";
export const ZAMLR_SUPPORT_EMAIL = "support@zamlr.com";
export const MEALIE_REPOSITORY_URL = "https://github.com/mealie-recipes/mealie";

export const ZAMLR_LICENSE_URL = `${ZAMLR_REPOSITORY_URL}/blob/main/LICENSE`;
export const ZAMLR_BUG_REPORT_URL = `${ZAMLR_REPOSITORY_URL}/blob/main/.github/README.md#report-a-bug`;

const RELEASE_VERSION = /^v\d+\.\d+\.\d+-zamlr\.\d+$/;

/** The git tag of a release is the same as its version. Other versions, such as `develop`, have no tag. */
export function getZamlrSourceUrl(version: string): string {
  return RELEASE_VERSION.test(version) ? `${ZAMLR_REPOSITORY_URL}/tree/${version}` : ZAMLR_REPOSITORY_URL;
}

export function getZamlrCommitUrl(commit: string): string {
  return `${ZAMLR_REPOSITORY_URL}/commit/${commit}`;
}
