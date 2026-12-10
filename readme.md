# skymaps-js

`@4pi-tech/skymaps-js`: interactive sky maps for the browser, drawn with D3
(stars, constellations, deep-sky objects, the Milky Way, planets).

```bash
npm install @4pi-tech/skymaps-js
```

Published on npmjs.com from this repository.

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

Pushing the tag triggers [`.github/workflows/publish-package.yml`](.github/workflows/publish-package.yml), which:

- verifies the tag matches `package.json`
- runs `npm ci`
- runs the test suite when test files exist
- runs `tsc`
- builds the package
- publishes to npmjs.com

## Publishing access

The workflow publishes through npm trusted publishing (GitHub OIDC): no token
is stored. The trusted publisher is set in the package settings on npmjs.com
(`4pi-tech` / `skymaps-js` / `publish-package.yml`).

## License

MIT, Copyright (c) 2026 4Pi Technologies. See [LICENSE](LICENSE).
