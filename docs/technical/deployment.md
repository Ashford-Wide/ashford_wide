# Deployment

This site is hosted on **Cloudflare Pages**, built automatically from the `main` branch of the GitHub repository at `Ashford-Wide/ashford_wide`.

## How deployment works

Cloudflare Pages watches the `main` branch. Every push to `main` triggers a new build and deployment automatically — no manual steps needed. The build command is `hugo --minify --cacheDir=$PWD/.cache` and the output directory is `public`.

Cloudflare Pages runs the Hugo build itself, so there is no build step in GitHub Actions for production deploys.

### Build settings (Cloudflare Pages dashboard)

| Setting | Value |
|---|---|
| Framework preset | Hugo |
| Build command | `hugo --minify --cacheDir=$PWD/.cache` |
| Build output directory | `public` |
| Root directory | *(leave blank)* |
| Build cache | Enabled (**Settings → Build → Build cache**) |

The site targets **Hugo v0.171.0**. That version is recorded in `.hugo-version` and pinned in the accessibility CI workflow (`.github/workflows/a11y.yml`). Set the `HUGO_VERSION` environment variable to `0.171.0` in the Cloudflare Pages dashboard (**Settings → Variables and Secrets**) so production builds use the same version. Without it, Cloudflare uses its build image's default Hugo version, which may differ. When upgrading Hugo, update all three places together.

Since v0.170.0, Hugo ships as a single standard binary with no separate "extended" edition. This site doesn't use Sass, so nothing else needs to change.

The `--cacheDir` flag plus the dashboard's Build cache setting let Cloudflare persist Hugo's `.cache` directory between builds, so image processing isn't repeated from scratch on every deploy. Hugo is auto-detected via `hugo.toml` at the repo root; see [Cloudflare's Hugo build caching docs](https://developers.cloudflare.com/pages/configuration/build-caching/#frameworks). Cache is purged 7 days after its last read, so an idle repo could see one slower "cold" build — the [daily rebuild](#daily-rebuild) below incidentally keeps the cache warm by triggering a build every day regardless of content changes.

## Daily rebuild

Because Hugo's `now` is evaluated at build time, events will not move from upcoming to past unless the site is rebuilt. A scheduled GitHub Actions workflow triggers a fresh Cloudflare Pages build every day at 2am UTC:

**[`.github/workflows/daily-rebuild.yml`](../../.github/workflows/daily-rebuild.yml)**

This workflow POSTs to a Cloudflare Pages Deploy Hook. The hook URL is stored as a GitHub repository secret named `CLOUDFLARE_DEPLOY_HOOK_URL`.

To create or replace the hook: Cloudflare Pages dashboard → your project → **Settings → Builds & deployments → Deploy Hooks**. After generating the URL, add or update the repository secret at **GitHub → Settings → Secrets and variables → Actions → Repository secrets**.

## Cloudflare zone features

Some agent-facing behaviour is configured in the Cloudflare dashboard for the `ashfordwide.com` zone, not in this repo:

- **Search for Agents**: serves `/.well-known/search` and injects `agent:` meta tags into HTML responses. Its index lives under **AI → AI Search**. See [seo.md](seo.md#search-for-agents-well-knownsearch).

## GitHub Actions workflows

| Workflow | Trigger | Purpose |
|---|---|---|
| `daily-rebuild.yml` | Daily at 2am UTC + manual | Triggers Cloudflare Pages rebuild so event dates stay current |
| `a11y.yml` | Push/PR to `main` | Runs WCAG 2.2 AA accessibility tests |
| `update.yml` | Weekly, Mondays at 7am UTC + manual | Upgrades npm packages and opens a PR |

## CMS (Sveltia)

The CMS is served at `/admin/`. It commits content changes directly to the `main` branch via the GitHub API, which triggers a Cloudflare Pages build automatically.

The CMS backend is configured in [`static/admin/config.yml`](../../static/admin/config.yml). The `repo` field must match the GitHub repository slug:

```yaml
backend:
  name: github
  repo: Ashford-Wide/ashford_wide
  branch: main
```

In local development the CMS uses the File System Access API (Chrome/Edge only) to edit files directly without committing to GitHub.

Editor sign-in (production only, via GitHub OAuth) is handled by a separate Cloudflare Worker, [`Ashford-Wide/aw-auth`](https://github.com/Ashford-Wide/aw-auth) — it has its own deploy lifecycle independent of this repo's Pages build. The connection is wired up by a `base_url` line in the same `static/admin/config.yml` file shown above:

```yaml
backend:
  name: github
  repo: Ashford-Wide/ashford_wide
  branch: main
  base_url: https://aw-auth.ashford-wide.workers.dev/
```

See [`docs/technical/cms_infra.md`](cms_infra.md) for full setup details.

## Resources cache

Hugo saves processed images to `/resources/_gen/images/`. This directory was historically committed to the repository so Cloudflare Pages wouldn't re-process images on every deploy — that's no longer necessary now that Cloudflare's Build cache (see above) persists Hugo's own cache between builds instead. This was verified across a full day boundary via the daily rebuild (cache restored successfully on a zero-content-change build the following morning), so `resources/_gen/images/` has been removed from git and added to `.gitignore`. Don't commit it going forward — it's regenerated from the persisted build cache on each deploy.
