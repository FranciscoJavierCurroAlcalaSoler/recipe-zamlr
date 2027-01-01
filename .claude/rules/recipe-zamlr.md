# Recipe Zamlr: fork rules

Recipe Zamlr is a fork of Mealie (https://github.com/mealie-recipes/mealie), licensed AGPL-3.0.
Upstream's `AGENTS.md` (which `CLAUDE.md` links to) explains the codebase: follow it.
This file adds the rules that apply only to the fork.

## Files that belong to the fork

- Never edit upstream's `AGENTS.md`, `CLAUDE.md` or `.claude/skills/`: our instructions live in `.claude/rules/` so upstream syncs don't conflict.
- The owner's private notes are in a separate private repository. Never copy them into the fork.
- Keep a `FORK_CHANGES.md` at the repo root: a dated list of what Recipe Zamlr changed relative to Mealie.

## Remotes and branches

- `origin` = the Recipe Zamlr repository. `upstream` = https://github.com/mealie-recipes/mealie (default branch `mealie-next`).
- `main` = what we deploy. Feature work goes on `feature/<name>`. Upstream merges go on `upstream-sync/<version>`.
- Pull requests go to `main` of the Recipe Zamlr repository. GitHub proposes Mealie's repository as the target in a fork: always name ours explicitly.
- Sync from upstream **release tags** (`vX.Y.Z`), not from the moving `mealie-next` branch.

## Syncing with upstream (at every upstream release, roughly every 1–2 weeks)

1. `git fetch upstream --tags`
2. `git switch -c upstream-sync/vX.Y.Z main`, then `git merge vX.Y.Z`
3. Resolve conflicts. Look for our `ZAMLR:` markers first.
4. Check database migrations (see below), regenerate generated code, run backend and frontend tests.
5. Merge into `main` only when tests pass; add a line to `FORK_CHANGES.md`.

Security releases: upstream patches only its latest version. When release notes mention security fixes, sync and deploy within days instead of waiting for the next routine sync.

## Tests and GitHub workflows

- Upstream's pull request checks run only for `mealie-next`, so they don't test our `main`. Keep our own workflow (`.github/workflows/zamlr-ci.yml`) that runs the backend and frontend tests on every pull request to `main`.
- Disable upstream's scheduled and release workflows in the GitHub Actions settings. Don't edit or delete their files, so syncs don't conflict.
- Use tags, not GitHub releases, for our versions: publishing a release would start upstream's release workflow if it were enabled.

## Keeping users' data apart

- Groups are the isolation boundary between users. Never loosen or bypass group or household scoping to build a feature.
- Share between groups by copying a recipe into the recipient's group.
- Site-wide pages may show a recipe only if the recipe is public and neither its household nor its group is private. The filters in `mealie/repos/public_visibility.py` don't check the group: upstream does that separately, so our pages must add that check.
- Every feature that crosses groups needs tests showing that a user can't read or change another group's private data.

## Keeping merges cheap

- Prefer additions over edits: new modules, routes, services, components and pages, named so they are clearly ours (for example a `Zamlr` domain prefix, following upstream naming rules).
- Keep edits to upstream files small. Mark each one with a `ZAMLR:` comment (`# ZAMLR: ...` in Python, `<!-- ZAMLR: ... -->` in templates) so it is easy to find during merges.
- If a feature can work through Mealie's REST API or household webhooks, consider building it as a separate service instead of changing core code.
- Never hand-edit generated files (for example `frontend/app/lib/api/types/`): regenerate them as `AGENTS.md` describes.
- Put new UI strings under their own `zamlr` key group, in translation files of our own (English and German at least). Upstream's Crowdin never translates our strings, so we do it ourselves. Don't edit upstream's locale files.

## Database migrations

- Upstream added about 24 Alembic migrations in the 12 months to Dec 2026, so expect new ones in most syncs.
- Prefer new tables over altering upstream tables. Never edit upstream migration files.
- Create migrations with `mise run py:migrate -- "zamlr: <description>"`.
- After a sync, if Alembic reports more than one head, add a merge revision rather than rewriting history.
- Test every upgrade on a copy of the production database before deploying.

## Licence and branding (AGPL-3.0)

- Keep upstream's `LICENSE` and every copyright and licence notice.
- Record modifications with dates (`FORK_CHANGES.md`, and a short notice in changed files where practical).
- Every user interface must show the legal notices, for example in a footer or About page: "Recipe Zamlr is based on Mealie · AGPL-3.0 · Source code: <repository URL>". Users who reach it over the network must be able to get the source of the exact version we run.
- All code in this repository is AGPL-3.0, including our additions.
- Do not use Mealie's name or logo as our brand, and do not imply Mealie endorses Recipe Zamlr.
- "Zamlr", "Recipe Zamlr" and their logos are not licensed for reuse: keep a `TRADEMARKS.md` file saying so. Keep branding assets in one clearly named place so forks can rebrand easily.
- Never copy code from other Zamlr projects or any non-AGPL-compatible source into this repository.

## Contributing back to Mealie

- If a feature is generally useful, offer it upstream as a small pull request against `mealie-next`, following upstream `CONTRIBUTING.md` and the PR template. Only the owner decides to open one.
- Discuss bigger features on Mealie's Discord before building them, as their contributing guide asks.
- Keep upstreamable work on a branch based on upstream, free of Zamlr branding.
- Expect about 1–4 weeks before an outside pull request is merged.

## Deployment

- Production runs our own Docker image, built from this repository with upstream's `docker/Dockerfile`.
- The full image name is `ghcr.io/franciscojaviercurroalcalasoler/recipe-zamlr:<upstream version>-zamlr.<n>`, e.g. `ghcr.io/franciscojaviercurroalcalasoler/recipe-zamlr:3.33.0-zamlr.1`. There is no `latest` tag.
- To make a version, first check that all checks on the newest commit of `main` are green. Then push the tag `v<upstream version>-zamlr.<n>` for that commit, e.g. `v3.33.0-zamlr.1`.
- The tag starts `.github/workflows/zamlr-image.yml`, which builds, tests and publishes the image. Its job summary shows the image name, the digest and the size. The app reports the tag as its version.
- A published version is never overwritten: the workflow stops if the image already exists. The next version gets a new number.
- A pull request that changes this workflow runs it as a rehearsal, which publishes nothing.
- Back up the data volume and database before every upgrade, and keep the previous image.
- To roll back, restore the backup as well as the previous image: an older version may not work on a migrated database. Changes made since the backup are lost.
- Once our own migrations are in the database, it can't simply be switched back to the stock Mealie image.
