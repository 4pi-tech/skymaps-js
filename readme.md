# skymaps-js

`@onekiloparsec/skymaps-js` is published to GitHub Packages from this repository.

## Release

1. Update `package.json` to the release version you want.
2. Make sure the release commit is on `master`.
3. Create and push a matching tag such as `v4.6.0`.

```bash
npm version 4.6.0 --no-git-tag-version
git add package.json package-lock.json
git commit -m "chore(release): v4.6.0"
git tag v4.6.0
git push origin master --follow-tags
```

Pushing the tag triggers [`.github/workflows/publish-package.yml`](/Users/onekiloparsec/arcsecond/skymaps-js/.github/workflows/publish-package.yml), which:

- verifies the tag matches `package.json`
- runs `npm ci`
- runs the test suite when test files exist
- runs `tsc`
- builds the package
- publishes to GitHub Packages

## GitHub Packages Access

The workflow publishes with `GITHUB_TOKEN`, so the repository needs write access to the package. If this package already exists in GitHub Packages, open the package settings once and confirm this repository is listed under `Manage Actions access` with write permission.
