# Website releases

Use semantic versions in `package.json` and `package-lock.json`: `MAJOR.MINOR.PATCH`.

- Patch: copy, styling, metadata, assets, and bug fixes (for example, `0.1.0` → `0.1.1`).
- Minor: new features or substantial additions (for example, `0.1.1` → `0.2.0`).
- Major: intentionally incompatible changes (for example, `1.0.0` → `2.0.0`).

Name review branches `<description>-<version>`, such as `final-tweaks-0.1.1`.
Create a new versioned branch from the latest intended release commit; do not rename older review branches.

1. Update both package version files with `npm version <patch|minor|major> --no-git-tag-version`.
2. Commit the intended changes and run the production build.
3. Confirm the exact repository and every destination branch before each Git push.
4. Push the review branch for preview, and the same commit to `staging` for staging review.
5. After production approval, confirm the production destination and deploy that same reviewed commit.
6. Mark the production release with an annotated `v<version>` tag. Confirm the destination before pushing the tag too.

Record the commit and deployment URLs for each release. Versioned preview deployments are snapshots; the staging URL follows the latest staging deployment.
