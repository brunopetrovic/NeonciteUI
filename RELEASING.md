# Releasing Neoncite/UI

Neoncite releases coordinate four public surfaces:

1. the `neoncite` CLI package,
2. the `@neoncite/ui` package,
3. the GitHub release/tag,
4. the documentation site and registry.

Cloudflare deploys the current site and source registry independently of npm. Merging to `main` does not publish packages or create a release tag. Keep the last published version visible while the site offers newer source and matching starter ZIPs.

## Cloudflare deployment

The **Preview Deploy** workflow deploys same-repository pull requests to `https://neoncite-ui-pr-<number>.thorus.workers.dev/`. A push to `main` triggers **Deploy to Cloudflare Workers** for [production](https://neoncite-ui.thorus.workers.dev/). Both workflows audit the root, CLI and UI lockfiles, including development dependencies. An advisory rated moderate or higher blocks deployment. Only the Wrangler deployment step receives `CLOUDFLARE_API_TOKEN`.

Check CI and the relevant deployment workflow for the same commit. They run independently. From a clean checkout of that commit, build the site and compare production files with the local output. Use the preview origin to check a pull request.

```bash
set -e
site=https://neoncite-ui.thorus.workers.dev
check_dir=$(mktemp -d)
for file in r/index.json r/button.json neoncite.schema.json starters/button.zip; do
  curl -fsSL "$site/$file" -o "$check_dir/${file##*/}"
  cmp ".output/public/$file" "$check_dir/${file##*/}"
done
```

In a browser, open a component, navigate its demo with the keyboard, check the Theme Builder with the Ocean preset, and verify Motion Lab with reduced motion enabled. Check the registry URL shown in **Docs → Installation**. It should use the deployed origin followed by `/r`.

## Canonical version state

Source and public release state is centralized in `src/lib/release-status.ts`.

- `SOURCE_VERSION` must match `packages/cli/package.json`, `packages/ui/package.json`, and the CLI `CLI_VERSION` constant.
- `PUBLIC_VERSION` is the latest version verified live on npm and GitHub Releases.
- `SOURCE_IS_PUBLIC` is `false` while a source version is prepared but not yet published; it becomes `true` only after both npm packages and the GitHub release are verified.

`node scripts/validate-version-parity.mjs` enforces those invariants and checks the main README/changelog release wording.

## Required repository protection

Protect `main` before relying on automated dependency updates or release automation.

Recommended GitHub ruleset / branch-protection settings:

- require pull requests before merging,
- require the repository CI check to pass,
- require branches to be up to date before merging or use GitHub merge queue,
- block force pushes,
- block branch deletion,
- apply the rules to administrators unless emergency bypass is explicitly intended.

Renovate patch automerge must never be allowed to bypass required checks.

## npm Trusted Publishing

Preferred authentication is npm Trusted Publishing (OIDC), not a long-lived write token.

Configure a Trusted Publisher separately for **both** npm packages:

- GitHub owner/repository: `brunopetrovic/NeonciteUI`
- workflow filename: `npm-publish.yml`
- GitHub Environment: `npm`
- allowed action: `npm publish`

The release workflow grants `id-token: write`, runs on a compatible Node/npm version, and npm automatically prefers OIDC when the trusted publisher is configured.

During migration, the `npm` GitHub Environment may retain `NPM_TOKEN` as a fallback. After one successful OIDC release, remove the write token and set npm publishing access to disallow traditional tokens if that policy fits the project.

## Release procedure

### 1. Prepare source

Update the coordinated source version in:

- `packages/cli/package.json`,
- `packages/ui/package.json`,
- `packages/cli/src/index.ts` (`CLI_VERSION`),
- `src/lib/release-status.ts` (`SOURCE_VERSION`).

Keep `PUBLIC_VERSION` on the last verified release and `SOURCE_IS_PUBLIC=false` until publication succeeds.

Update `CHANGELOG.md` using an `## X.Y.Z (unreleased)` heading. Set the installation commands and registry snapshot in the two package READMEs to the source version before packing. npm ships those files with the release. Preserve historical migration notes. Keep the public site and repository landing page on the verified version until publication succeeds.

### 2. Validate the release branch

Use the Node and npm versions from [CI](.github/workflows/ci.yml) and run these checks from a clean checkout. Use separate commands for each package because each has its own lockfile.

```bash
npm run audit:deploy
npm ci
npm ci --prefix packages/cli
npm ci --prefix packages/ui
npx playwright install --with-deps chromium
npm run validate
npm run build --prefix packages/cli
npm run build --prefix packages/ui
node --test tests/cli-setup.mjs tests/package-smoke.mjs
node tests/cli-smoke.mjs
git diff --exit-code
```

The [publish workflow](.github/workflows/npm-publish.yml) also runs the validation and distribution checks before packaging. The isolated consumers install the packed files to catch missing dependencies, import errors and missing Tailwind utilities that a shared checkout can hide.

### 3. Dry-run publication

From GitHub Actions, run **Publish to npm** with `dry_run=true` (the default).

The dry run must:

- pass `npm audit --audit-level=moderate` for the root and both packages,
- pass the full `npm run validate` chain,
- build both packages and pass the isolated consumer checks,
- pack both packages,
- perform no npm publish and create no GitHub release.

### 4. Publish

Run **Publish to npm** with `dry_run=false` through the protected `npm` GitHub Environment.

The workflow skips versions that are already live. npm can accept an upload before the public registry lists it. The verification step checks both packages every 20 seconds for up to 31 attempts. Once both are visible, the workflow creates the matching GitHub release and tag if they are missing.

If verification times out after npm accepted both uploads, check each version with `npm view neoncite@X.Y.Z version --prefer-online` and `npm view @neoncite/ui@X.Y.Z version --prefer-online`. When both resolve, rerun the original job on the same commit. It will skip the existing versions and finish the release.

Do not mark the source version public before that workflow succeeds.

### 5. Finalize public release state

After npm and GitHub verification:

- set `PUBLIC_VERSION` equal to `SOURCE_VERSION`,
- set `SOURCE_IS_PUBLIC=true`,
- change `## X.Y.Z (unreleased)` to `## X.Y.Z` in `CHANGELOG.md`,
- update installation examples in the root README and `public/llms.txt` for the newly published version,
- run `npm run validate` and `node scripts/validate-version-parity.mjs`,
- merge the finalization PR to `main`,
- verify the production Cloudflare deployment succeeds.

### 6. Clean-room verification

In a fresh React and Tailwind v4 application, replace `X.Y.Z` with the published version. Use the registry snapshot from its release tag so newer deployments cannot change the test inputs.

```bash
npx neoncite@X.Y.Z init -y --registry https://raw.githubusercontent.com/brunopetrovic/NeonciteUI/vX.Y.Z/public/r
npx neoncite@X.Y.Z add button card dialog
npm install @neoncite/ui@X.Y.Z
```

Typecheck and production-build that application. Verify root imports, component subpath imports, and `@neoncite/ui/tokens.css`.

## Release is complete only when

- npm `neoncite@X.Y.Z` is live,
- npm `@neoncite/ui@X.Y.Z` is live,
- GitHub Release `vX.Y.Z` exists,
- `src/lib/release-status.ts` marks that version public,
- the production documentation site displays that public version,
- the production registry is reachable,
- the main-branch CI and Cloudflare deployment are green.
