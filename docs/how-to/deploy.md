# How-to: Deploy

The site is a Cloudflare Pages project **connected to this GitHub repo**
(Pages Git integration), like our other projects. Cloudflare builds and deploys
every push itself:

- **Push to `main`** → production deploy to `cybersecurity.tims.org.au`.
- **Push any other branch, or open a pull request** → a preview deploy with its
  own link. Cloudflare adds a status check and a comment with the link to the PR.

There's no GitHub Actions deploy any more (it was removed in Dec 2026 when the
project moved from Direct Upload to Git integration; see the history note
below).

> **Database changes go first.** Builds deploy code only; they never run
> migrations. Apply a new migration to the **preview** database, review it on
> the PR's preview link, then apply it to **production before merging** (see
> [How-to: Run migrations](run-migrations.md)).

## The Pages project

| Setting | Value |
|---|---|
| Project | `cybersecurity-champions` (Concinnity Cloudflare account) |
| Repo / production branch | `Concinnity-AU/cybersecurity-champions`, `main` |
| Root directory | `frontend` |
| Build command / output | `npm run build` / `dist` |
| Node | 20 (`frontend/.node-version`) |
| Bindings and vars | `frontend/wrangler.toml`: top level is production, `[env.preview]` is previews |
| Secrets | `TURNSTILE_SECRET` on production (real) and preview (Turnstile test secret) |

Production uses the D1 database `cybersecurity-champions-db`. Previews use
`cybersecurity-champions-db-preview`, so preview plays never reach TIMS's live
figures, and Turnstile test keys, so the participant form works on preview
links. `vite.config.ts` picks the Turnstile site key: real on `main`, test on
previews.

## Normal path

```sh
git switch -c feat/my-change
# ...work, commit...
git push -u origin feat/my-change
gh pr create        # Cloudflare comments the preview link on the PR
# review on the preview link, then merge: main deploys to production
```

A production build takes a couple of minutes. Watch it under Workers & Pages →
`cybersecurity-champions` → Deployments, or on the commit's status check in
GitHub.

## Manual deploy (one-off)

Rarely needed. From `frontend/`:

```sh
npm run deploy   # = npm run build && wrangler pages deploy dist --project-name=cybersecurity-champions
```

You must be logged in (`npx wrangler login`). A manual build uses your local
`.env.local` vars, so prefer a push for anything going to production.

## When you must redeploy even without code changes

Cloudflare **Pages secrets apply to new deployments only**. After changing
`TURNSTILE_SECRET` (or any secret), trigger a deploy: push a commit, or use
**Retry deployment** on the latest production deployment in the dashboard. See
[How-to: Manage secrets](manage-secrets.md).

## Verify a deploy

```
https://cybersecurity.tims.org.au/api/health   → {"ok":true}
```

Then load the site and complete a challenge, and check in devtools that
`POST /api/start` and `POST /api/event` (click the course button) return `204`.
To watch for runtime errors live, see
[How-to: Monitor and debug](monitor-and-debug.md).

## Rolling back

In the Cloudflare dashboard → Workers & Pages → `cybersecurity-champions` →
Deployments, promote a previous production deployment to roll back the SPA and
Functions. This does **not** roll back database changes; handle those with a
corrective migration.

## History

Until 9 Dec 2026 the site ran on a **Direct Upload** project,
`cybersecurity-champions-frontend`, deployed by `.github/workflows/deploy.yml`.
Cloudflare can't convert Direct Upload projects to Git integration, so a new
project took over the custom domain (DNS CNAME `cybersecurity` →
`cybersecurity-champions.pages.dev`, managed by TIMS). The old project was kept
briefly for rollback.
