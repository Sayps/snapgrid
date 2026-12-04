# Deployment: snapgrid.app is not connected to anything

Measured on 2026-12-04. This file exists because a whole content round was
written before anyone checked whether the domain served the site.

## The finding

```
$ node scripts/check-live.mjs
https://snapgrid.app  parked  200 114b  sitemap local 51 live 1
  parking marker found: /lander
```

What `https://snapgrid.app/` actually returns:

```html
<!DOCTYPE html><html><head><script>window.onload=function(){window.location.href="/lander"}</script></head></html>
```

114 bytes. `/lander` serves `img1.wsimg.com/parking-lander/...` with
`window.LANDER_SYSTEM="PW"` and `{ap:"parking"}`.

DNS agrees:

| Record | Value | Owner |
|---|---|---|
| NS | `ns47.domaincontrol.com`, `ns48.domaincontrol.com` | GoDaddy |
| A | `3.33.130.190`, `15.197.148.33` | GoDaddy parking |
| CNAME www | `snapgrid.app` | — |

`site:snapgrid.app` on Google returns no organic results. `sitemap.xml` on the
live domain lists one URL: `https://snapgrid.app/lander`.

**This is why every ranking query returns 0/5.** Not index lag, not missing
backlinks, not content depth. There are zero indexable pages on the domain.

## Why it happened

- `git push origin master` pushes to `github.com/Sayps/snapgrid`. That repo has
  no deploy workflow, no Netlify/Vercel/Cloudflare config, and no Pages site.
  Pushing has never deployed anything.
- The app was only ever shared through tunnels (`cloudflared`, `localhost.run`,
  `serveo`) and then a Tailscale Funnel at
  `https://cipes.tail3ba309.ts.net/`. That funnel is still up and still serves
  the real build, but it is a `.ts.net` host that nobody searches for, and its
  canonicals point at the parked `snapgrid.app`.
- The domain was bought at GoDaddy and left on the default parking page.

## What is ready now

- `.github/workflows/deploy.yml` builds the site, runs the same five checks as
  the weekly gate, and publishes `dist/` to GitHub Pages on every push to
  `master`. It is gated on the repo variable `PAGES_ENABLED`, because a workflow
  that fails on every push for a reason you already know hides the failures you
  do not. Once Pages exists: `gh variable set PAGES_ENABLED --body true`.
- `scripts/check-live.mjs` measures the domain and returns
  `serving | stale | parked | foreign | unreachable`. It is wired into
  `scripts/maintenance.mjs` as a non-fatal `live=` field, so the weekly log
  records deployment state from now on.
- `https://snapgrid.app` is the canonical origin everywhere: `astro.config.mjs`,
  every canonical tag, the sitemap, `robots.txt` and `llms.txt`.

## What is blocked, and on what

GitHub Pages refuses to enable on this repo:

```
gh api -X POST repos/Sayps/snapgrid/pages -f build_type=workflow
422: Your current plan does not support GitHub Pages for this repository.
```

The repo is private and the account is on the free plan, which only allows Pages
for public repositories. So one of these has to happen first:

1. **Make the repo public** (`gh repo edit Sayps/snapgrid --visibility public`).
   The site is public anyway; the source becomes readable. Free, no new account.
2. **Upgrade the GitHub plan**, keep the repo private.
3. **Use another host** (Cloudflare Pages, Netlify, Vercel) and give me an API
   token or a one-off CLI login. Each needs the same DNS step below.

## DNS records to add at GoDaddy

My Products → Domain → DNS → Manage Zones. Delete the two parked `A` records
(`3.33.130.190`, `15.197.148.33`) and add:

| Type | Name | Value |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `sayps.github.io` |

Optional IPv6:

| Type | Name | Value |
|---|---|---|
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |

Then, in the repo: Settings → Pages → Custom domain `snapgrid.app`, wait for the
DNS check, and tick **Enforce HTTPS**.

## Verification, once DNS is changed

```
node scripts/check-live.mjs
# expect: https://snapgrid.app  serving  ...  sitemap local 51 live 51
```

Then, and only then, a ranking number means something:

```
node scripts/serp-rank.mjs     # Google, via serper.dev
```

## Fallback while blocked

The Tailscale Funnel at `https://cipes.tail3ba309.ts.net/` still serves a real
build. It is not a substitute for the domain: it is not the canonical origin, it
is not what the sitemap advertises, and it is a hostname no one searches for.
Do not report it as "the site is live".
