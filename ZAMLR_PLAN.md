# Plan for Recipe Zamlr

Recipe Zamlr is a recipe manager with a meal planner and shopping lists.
It is a fork of [Mealie](https://github.com/mealie-recipes/mealie) and runs at <https://recipe.zamlr.com>.

This plan can change. [FORK_CHANGES.md](FORK_CHANGES.md) lists what is already done.

## First version: `3.33.0-zamlr.1`

The first version is small. It has three parts:

1. **Tests and documents (done).** We added our own test workflow and the documents of the fork. The app did not change.
2. **Name and source notice (done).** The app has our name and icons. Every page shows a notice with a link to the source code.
3. **Docker image (done).** GitHub builds the image. The first version is live.

## Planned features

We plan these features for later versions. The order is not fixed.

- Email verification at sign-up.
- Send a copy of a recipe to another user.
- A Discover page for the whole site. It shows public recipes only.
- Import recipes from pasted or uploaded text, without AI.
- Users can delete their own account.
- Users can report public content.
- New groups are private by default (done, for the next version).
- One Publish button for a recipe. It tells the user what else becomes visible.
- Group admins manage the households of their own group.
- Legal pages.

## Undecided

- Members switch between the households of their group, if their admin allows it.
  We want to ask Mealie's developers first.
