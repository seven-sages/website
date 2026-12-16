# Seven Sages of Rome – Research Hub

Frontend for [seven-sages-of-rome.org](https://seven-sages-of-rome.org), the central hub of the Seven Sages of Rome project. Page content is served from Directus.

## Tech Stack

- Nuxt 4, Vue 3, Nuxt UI 4, Tailwind CSS 4
- Directus SDK for CMS content
- pnpm

## Development

```bash
cp .env.example .env
pnpm install
pnpm dev
```

Or with Docker:

```bash
docker compose up
```

### Checks

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Configuration

| Variable                   | Description          |
| -------------------------- | -------------------- |
| `NUXT_PUBLIC_DIRECTUS_URL` | Base URL of Directus |

## Production

Release images are published to `ghcr.io/seven-sages/website`.

```bash
WEBSITE_VERSION=latest docker compose -f compose.prod.yaml up -d
```

## Releases

Commits follow [Conventional Commits](https://www.conventionalcommits.org). After CI passes on `main`, python-semantic-release bumps `package.json`, updates `CHANGELOG.md` and tags `vX.Y.Z`. The tag triggers the release workflow, which builds, scans, signs and publishes the image and creates the GitHub release. Pushes to `dev` publish `dev` branch images; release candidates (`vX.Y.Z-rc.N`) can be cut from `dev` via the Semantic Release workflow dispatch.

The Semantic Release workflow needs a `RELEASE_TOKEN` secret (a token allowed to push to `main` and create tags) so its tag push triggers the release workflow.
