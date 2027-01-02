# Changes in this fork

This file lists what Recipe Zamlr changed relative to [Mealie](https://github.com/mealie-recipes/mealie).
The newest entry is at the top.

## 2 January 2027: new groups are private by default

The checkbox "Keep My Recipes Private" on the sign-up form is now ticked at the start.
The server also makes a new group private when a sign-up does not send the field.
Users can still untick the checkbox to create a public group. Existing groups keep their settings. There is no database change.
See [pull request 4](https://github.com/FranciscoJavierCurroAlcalaSoler/recipe-zamlr/pull/4).

We edited one line in each of these two files of Mealie:

- `mealie/schema/user/registration.py`: the default of `private` is `True`.
- `frontend/app/pages/register/index.vue`: `groupPrivate` starts as `true`.

These two lines have no `ZAMLR:` comment on purpose, because we may offer the change to Mealie. Check both files at the next sync.

We added tests to Mealie's `test_group_registration.py` and `test_group_invitation.py`. We also added our own browser test, `zamlr-signup.spec.ts`.

## 1 January 2027: Docker image

The app did not change. GitHub can now build, test and publish our Docker image when we push a version tag.
See [pull request 3](https://github.com/FranciscoJavierCurroAlcalaSoler/recipe-zamlr/pull/3).

We added this file:

- `.github/workflows/zamlr-image.yml`: builds the image for amd64, tests it with PostgreSQL 17, and publishes it in GitHub's container registry. A published version is never overwritten.

`.claude/rules/recipe-zamlr.md` now explains how to make a version.

## 1 January 2027: our name, icons and source notice

The app now has our name and icons. Every page shows a notice with links to Mealie, the license and the source code.
The notice also has a link to report a problem by email. There is no database change.
See [pull request 2](https://github.com/FranciscoJavierCurroAlcalaSoler/recipe-zamlr/pull/2).

We edited these files of Mealie. Each edit has a `ZAMLR:` comment:

- `frontend/app/pages/login.vue`, `frontend/app/pages/register/index.vue` and `frontend/app/pages/admin/setup.vue`: the title shows the name from `BRANDING_NAME`.
- `frontend/app/layouts/blank.vue`, `frontend/app/layouts/basic.vue`, `frontend/app/components/Layout/LayoutParts/AppSidebar.vue` and `frontend/app/error.vue`: show the notice.
- `frontend/app/pages/admin/site-settings.vue`: the links for the version, the build and bug reports go to our repository.
- `frontend/nuxt.config.ts`: our name, description and icons.
- `mealie/routes/spa/manifest.py`: our description and icons for the installed app. The list of Mealie's screenshots is gone.
- `mealie/routes/spa/__init__.py`: the link preview of a recipe without a photo shows our icon.
- `mealie/routes/admin/admin_about.py`: the version check ignores our suffix, for example `-zamlr.1`.

We added these files:

- `frontend/public/zamlr/`: our icons.
- `frontend/app/lib/zamlr/links.ts`: the addresses of our site, repository and support. Change them here if you run your own fork.
- `frontend/app/components/Domain/Zamlr/ZamlrNotice.vue`: the notice.
- `frontend/app/lang/zamlr/` and `frontend/app/composables/use-zamlr-i18n.ts`: our texts in English, German and Spanish.
- `mealie/core/zamlr_version.py`: finds the Mealie version that our version is based on.
- Tests: `ZamlrNotice.test.ts`, `test_zamlr_spa.py`, `test_zamlr_version.py` and `zamlr-branding.spec.ts`.

`.github/README.md` now gives the email address for bug reports.

## 1 January 2027: tests and documents

The app did not change. [Pull request 1](https://github.com/FranciscoJavierCurroAlcalaSoler/recipe-zamlr/pull/1) added these files:

- `.github/workflows/zamlr-ci.yml`: runs the tests and checks the Docker image on every pull request to `main`.
- `.claude/rules/recipe-zamlr.md`: rules for work on the fork.
- `.github/README.md`: the README that GitHub shows for this repository.
- `ZAMLR_PLAN.md`: the plan for the first version and later features.
- `FORK_CHANGES.md`: this list.
- `TRADEMARKS.md`: rules for the use of our name and logos.

## 1 January 2027: fork created

We forked Recipe Zamlr from Mealie [v3.33.0](https://github.com/mealie-recipes/mealie/releases/tag/v3.33.0).
