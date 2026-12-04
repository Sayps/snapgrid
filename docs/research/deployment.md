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

## Status after the 2026-12-04 unblock

| Step | State |
|---|---|
| Repo visibility | **public** (`gh repo edit Sayps/snapgrid --visibility public`) |
| GitHub Pages | **enabled**, `build_type: workflow` |
| Deploy workflow | **green** — run `47305716827`, build + 5 checks + deploy |
| Artifact served | `https://sayps.github.io/snapgrid/` returns 200, sitemap lists 51 URLs |
| Custom domain | set to `snapgrid.app` in Pages settings |
| DNS at GoDaddy | **not changed yet — this is the remaining manual step** |
| HTTPS enforcement | off until DNS verifies, then re-enable |

The Pages URL is not the product: the build uses absolute `/assets/...` paths and
`https://snapgrid.app` canonicals, so it renders correctly only at the domain
root. `sayps.github.io/snapgrid/` proves the artifact deployed; it is not a place
to send anyone.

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

Leave any `CNAME` for `www` at `snapgrid.app` replaced by the `sayps.github.io`
target — the apex CNAME currently in place points at itself and will not resolve
Pages.

After DNS propagates (minutes to an hour), tick **Enforce HTTPS** in
Settings → Pages. GitHub issues the certificate automatically once the DNS check
passes; `https_enforced` is currently `false` for that reason.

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
