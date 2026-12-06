# SEO baseline — SnapGrid vs the browser photo booths

**Taken:** 2026-12-04
**Purpose:** make "rank higher than the other photo booth sites" a measurable claim
instead of a vibe. Every number here is reproducible with the commands at the
bottom.

## 1. Search visibility for the queries we target

Method: Perplexity Search API, 10 results per query, hostnames de-duplicated in
result order. This is Perplexity's index, **not** Google — see §5.

| Query | Who appears (in order) | SnapGrid |
|---|---|---|
| `free online photobooth no signup` | polaroidcam.com, tryphotobooth.com, **bopbooth.com**, photobooth-free.com, freeonlinephotobooth.com, snapatoo.com, photobooth-web.com | absent |
| `photo strip maker online free` | photostripmaker.com, boothstrip.com, polaroidcam.com, fotostrip.online, i2symbol.com, dreamina.capcut.com, stunna-app.com, denoir.me, snappystrip.app | absent |
| `korean photobooth 4 cut online` | boothexperiences.com, freephotobooth.online, denoir.me, photobooth-online.com, **bopbooth.com**, 1photobooth.net, my4cut-official.com, livephototools.com, polaroidcam.com, dichvu321.com | absent |
| `virtual photobooth for parties` | thevirtualphotobooth.com, virtualbooth.me, jollypics.com, photoboothmy.com, cellfybooth.com, magicphotobooth.party, emtechenterprises.com, theselfiespot.com, boothco.uk, photoboothsupplyco.com | absent |
| `best online photo booth 2026` | **rollbooth.com**, gaugius.com, tryphotobooth.com, photobooth-online.com, sigmadax.com, beautyplus.com, boothsummer.com, axiobench.com, scenedisposable.com | absent |

**Baseline: 0 of 5.** BopBooth appears in 2, RollBooth in 1, LensBooth in 0.
Nobody in the "virtual photobooth for parties" result set is a browser booth —
that query is the cheapest one to enter and we already publish a page for it.

## 2. What each site actually publishes

Method: `node scripts/competitor-baseline.mjs` (fetch, follows redirects, reads
each site's own `sitemap.xml`), cross-checked with a real Chrome render via
`chrome-devtools`.

| Site | Sitemap URLs | Guides | Home words | H1 | Title (chars) | llms.txt |
|---|---|---|---|---|---|---|
| **SnapGrid** | 43 | 15 | 834 | — (see gap G4) | 33 | yes |
| BopBooth | 19 | 0 | 1092 | "Your photobooth, in the browser." | 58 | yes |
| LensBooth | 1 (`/lander`) | 0 | 0 | none | none | yes (stale) |
| RollBooth | 75 | **54** | 1121 | "Your Online Photobooth" | 66 | yes |

Corrections to the earlier research (which read only `llms.txt`):

- **LensBooth is not a competitor any more.** The browser lands on
  `https://lensbooth.com/lander` with an empty document — no title, no text, no
  nav. Its `llms.txt` still advertises 48 guides. Any plan that assumed a
  48-guide rival was working from a stale file.
- **RollBooth has 54 guides, not ~20.** They are flat `/blog-<slug>` URLs, which
  a `/blog/`-only matcher under-counts. The baseline script now matches all
  three shapes (`/blog-…`, `/blog/…`, `/guides/…`).
- **BopBooth has no blog at all** (19 URLs: 10 app routes, 4 landing pages,
  legal pages). It ranks on two queries anyway, which says the ranking gap is
  authority and internal linking, not page count.

## 3. Where we already win

- **Named layouts:** 9 engine layouts, all advertised, each with a page. BopBooth
  ships 4 format pages, RollBooth 4 booth modes.
- **Landing pages:** 17 vs BopBooth's 4 and RollBooth's ~13.
- **Structured data:** WebApplication + FAQPage on every landing page,
  BlogPosting + BreadcrumbList + FAQPage on every guide. Neither rival's home
  page carries FAQPage markup.
- **Privacy positioning:** local-only processing is stated on every page; rivals
  describe upload-based editing.

## 4. Gaps to close, in order of expected return

| # | Gap | Evidence | Action |
|---|---|---|---|
| G1 | Guide count: 15 vs 54 | §2 | Publish ~40 more, matching RollBooth's event/audience split (bachelorette, hen party, corporate, graduation, device-specific: iPhone, laptop, webcam) |
| G2 | Zero visibility on `virtual photobooth for parties` | §1 | The result set contains no browser booth — target it with the existing `/virtual-photobooth` page plus a guide |
| G3 | No authority signal | §1: we rank nowhere despite 43 pages | Backlinks and internal linking; on-site work alone will not move an external index |
| G4 | `/photobooth` has no `<h1>` | `check-seo.mjs` known-exception | Needs an engine edit (read-only rule) |
| G5 | No Google position data | §5 | Needs a SERP API key or Search Console access — user decision |

## 5. What this baseline can and cannot prove

- **Can:** page/guide inventory, title and description shape, structured data,
  redirect health, visibility in Perplexity's index, and Google positions via
  Serper.dev (key supplied 2026-12-04) — all reproducible.
- **Cannot:** anything about a page that is not served. See "The 0/5 has a
  cause" below: the domain is parked, so no ranking number describes this site
  yet.

## 6. Re-measuring

```bash
node scripts/maintenance.mjs          # build + 5 checks + live state
node scripts/competitor-baseline.mjs  # refresh rivals, prints only what changed
node scripts/check-live.mjs           # does the domain serve this build?
node scripts/serp-rank.mjs            # Google positions, appends serp-history.json
```

Perplexity rows come from the `perplexity.search_web` tool with the same five
queries; the weekly report appends them here.

**Tooling:** `scripts/serp-rank.mjs` reads a Serper.dev key from
`~/.config/snapgrid/serp-key.txt` (never in the repo) and records Google
positions to `docs/research/serp-history.json`. `scripts/check-live.mjs`
measures whether the domain serves this build at all.

**camofox, for the record:** the `camofox-browser` MCP is a stdio proxy to a REST
server on `localhost:9377`. The proxy was healthy; the REST server was simply
not running, which surfaced as `camofox error: fetch failed`. Started, it then
reported the real error: the Camoufox browser binary was never downloaded
(`version.json` missing). `node postinstall.js` in the package fixes that. The
browser side therefore still runs through `chrome-devtools`.

## The 0/5 has a cause, and it is not index lag

Measured 2026-12-04, after the third content batch:

```
$ node scripts/check-live.mjs
https://snapgrid.app  parked  200 114b  sitemap local 51 live 1
  parking marker found: /lander
```

`snapgrid.app` is a GoDaddy parking page. It returns a 114-byte document that
redirects to `/lander`, which loads `img1.wsimg.com/parking-lander`. NS records
are `domaincontrol.com`, the A records are GoDaddy parking IPs, and the live
`sitemap.xml` lists exactly one URL: `/lander`. Google's `site:snapgrid.app`
returns nothing because there is nothing to index.

`git push origin master` pushes to GitHub. It has never deployed anything: there
was no workflow, no host config, no Pages site. The app has only ever been
reachable through tunnels and a Tailscale Funnel at
`https://cipes.tail3ba309.ts.net/`.

**So the earlier rows in this file were right about the number and wrong about
the reason.** No content push could have moved them. Fixing deployment is now
the first item, ahead of any further guide writing. Details, the exact DNS
records and the blocked-on-what are in `docs/research/deployment.md`.

## Ranking history

Rows are appended by the weekly report. "Hit" means `snapgrid.app` appeared in the
top 10 for that query. Rows marked Perplexity are Perplexity's index; rows marked
Google are Serper.dev.

| Date | Hits | Which query | Rivals present | Note |
|---|---|---|---|---|
| 2026-12-04 (baseline) | 0/5 | — | BopBooth 2, RollBooth 1 | before any content work |
| 2026-12-04 (after 5 guides) | 0/5 | — | BopBooth 2, RollBooth 1, flashbackbooth.me 1 | 48 pages built, not deployed |
| 2026-12-04 (after 8 guides) | 0/5 | — | BopBooth 2, RollBooth 1, flashbackbooth.me 1 | 51 pages built, not deployed |
| 2026-12-04 (Google) | 0/5 | all five absent | rollbooth.com #1, polaroidcam.com #2, rollbooth.com #1, rollbooth.com #8, polaroidcam.com #3, rollbooth.com #8 | measured with serper.dev |
| 2026-12-05 (Google) | 0/5 | free online photobooth no signup: absent; photo strip maker online free: absent; korean photobooth 4 cut online: absent; virtual photobooth for parties: absent; best online photo booth 2026: absent | rollbooth.com #1, polaroidcam.com #2, rollbooth.com #1, polaroidcam.com #3, rollbooth.com #4 | measured with serper.dev |
| 2026-12-05 (Google) | 0/5 | free online photobooth no signup: absent; photo strip maker online free: absent; korean photobooth 4 cut online: absent; virtual photobooth for parties: absent; best online photo booth 2026: absent | rollbooth.com #1, rollbooth.com #1, polaroidcam.com #3, tryphotobooth.com #7, rollbooth.com #4 | measured with serper.dev |
| 2026-12-05 (Google) | 0/5 | free online photobooth no signup: absent; photo strip maker online free: absent; korean photobooth 4 cut online: absent; virtual photobooth for parties: absent; best online photo booth 2026: absent | rollbooth.com #1, rollbooth.com #8, polaroidcam.com #2, rollbooth.com #5 | measured with serper.dev |
| 2026-12-05 (Google) | 0/5 | free online photobooth no signup: absent; photo strip maker online free: absent; korean photobooth 4 cut online: absent; virtual photobooth for parties: absent; best online photo booth 2026: absent | rollbooth.com #1, polaroidcam.com #5, tryphotobooth.com #8, rollbooth.com #1, polaroidcam.com #3, rollbooth.com #3, polaroidcam.com #8 | measured with serper.dev |
| 2026-12-05 (Google) | 0/5 | free online photobooth no signup: absent; photo strip maker online free: absent; korean photobooth 4 cut online: absent; virtual photobooth for parties: absent; best online photo booth 2026: absent | rollbooth.com #1, polaroidcam.com #3, tryphotobooth.com #8, rollbooth.com #8, polaroidcam.com #4 | measured with serper.dev |
| 2026-12-05 (Google) | 0/5 | free online photobooth no signup: absent; photo strip maker online free: absent; korean photobooth 4 cut online: absent; virtual photobooth for parties: absent; best online photo booth 2026: absent | rollbooth.com #1, rollbooth.com #6, polaroidcam.com #4, rollbooth.com #7 | measured with serper.dev |
| 2026-12-05 (Google) | 0/5 | free online photobooth no signup: absent; photo strip maker online free: absent; korean photobooth 4 cut online: absent; virtual photobooth for parties: absent; best online photo booth 2026: absent | rollbooth.com #1, polaroidcam.com #5, tryphotobooth.com #9, rollbooth.com #1, rollbooth.com #6, polaroidcam.com #3, rollbooth.com #5 | measured with serper.dev |
| 2026-12-05 (Google) | 0/5 | free online photobooth no signup: absent; photo strip maker online free: absent; korean photobooth 4 cut online: absent; virtual photobooth for parties: absent; best online photo booth 2026: absent | rollbooth.com #1, tryphotobooth.com #8, polaroidcam.com #4, tryphotobooth.com #8, polaroidcam.com #3, rollbooth.com #7 | measured with serper.dev |
| 2026-12-05 (Google) | 0/5 | free online photobooth no signup: absent; photo strip maker online free: absent; korean photobooth 4 cut online: absent; virtual photobooth for parties: absent; best online photo booth 2026: absent | rollbooth.com #1, rollbooth.com #1, polaroidcam.com #3 | measured with serper.dev |
| 2026-12-05 (Google) | 0/5 | free online photobooth no signup: absent; photo strip maker online free: absent; korean photobooth 4 cut online: absent; virtual photobooth for parties: absent; best online photo booth 2026: absent | rollbooth.com #2, rollbooth.com #1, tryphotobooth.com #7, rollbooth.com #7, polaroidcam.com #4 | measured with serper.dev |
| 2026-12-05 (Google) | 0/5 | free online photobooth no signup: absent; photo strip maker online free: absent; korean photobooth 4 cut online: absent; virtual photobooth for parties: absent; best online photo booth 2026: absent | rollbooth.com #4, rollbooth.com #1, polaroidcam.com #3, rollbooth.com #7 | measured with serper.dev |
| 2026-12-05 (Google) | 0/5 | free online photobooth no signup: absent; photo strip maker online free: absent; korean photobooth 4 cut online: absent; virtual photobooth for parties: absent; best online photo booth 2026: absent | rollbooth.com #1, polaroidcam.com #9, rollbooth.com #1, rollbooth.com #6, polaroidcam.com #3, rollbooth.com #6 | measured with serper.dev |
| 2026-12-06 (Google) | 0/5 | free online photobooth no signup: absent; photo strip maker online free: absent; korean photobooth 4 cut online: absent; virtual photobooth for parties: absent; best online photo booth 2026: absent | rollbooth.com #1, rollbooth.com #4 | measured with serper.dev |
| 2026-12-06 (Google) | 0/5 | free online photobooth no signup: absent; photo strip maker online free: absent; korean photobooth 4 cut online: absent; virtual photobooth for parties: absent; best online photo booth 2026: absent | rollbooth.com #1, tryphotobooth.com #8, rollbooth.com #1, rollbooth.com #8, polaroidcam.com #1, rollbooth.com #4, polaroidcam.com #8 | measured with serper.dev |
| 2026-12-06 (Google) | 0/5 | free online photobooth no signup: absent; photo strip maker online free: absent; korean photobooth 4 cut online: absent; virtual photobooth for parties: absent; best online photo booth 2026: absent | rollbooth.com #1, rollbooth.com #1, rollbooth.com #6, polaroidcam.com #1, rollbooth.com #4, polaroidcam.com #8 | measured with serper.dev |
| 2026-12-06 (Google) | 0/5 | free online photobooth no signup: absent; photo strip maker online free: absent; korean photobooth 4 cut online: absent; virtual photobooth for parties: absent; best online photo booth 2026: absent | rollbooth.com #1, rollbooth.com #1, polaroidcam.com #3 | measured with serper.dev |
| 2026-12-06 (Google) | 0/5 | free online photobooth no signup: absent; photo strip maker online free: absent; korean photobooth 4 cut online: absent; virtual photobooth for parties: absent; best online photo booth 2026: absent | rollbooth.com #1, tryphotobooth.com #7, rollbooth.com #1, tryphotobooth.com #7, rollbooth.com #4 | measured with serper.dev |
| 2026-12-06 (Google) | 0/5 | free online photobooth no signup: absent; photo strip maker online free: absent; korean photobooth 4 cut online: absent; virtual photobooth for parties: absent; best online photo booth 2026: absent | rollbooth.com #1, tryphotobooth.com #7, rollbooth.com #1, polaroidcam.com #3, rollbooth.com #4 | measured with serper.dev |
| 2026-12-06 (Google) | 0/5 | free online photobooth no signup: absent; photo strip maker online free: absent; korean photobooth 4 cut online: absent; virtual photobooth for parties: absent; best online photo booth 2026: absent | rollbooth.com #1, polaroidcam.com #5, rollbooth.com #1, rollbooth.com #6, polaroidcam.com #3, rollbooth.com #4 | measured with serper.dev |
| 2026-12-06 (Google) | 0/5 | free online photobooth no signup: absent; photo strip maker online free: absent; korean photobooth 4 cut online: absent; virtual photobooth for parties: absent; best online photo booth 2026: absent | rollbooth.com #1, tryphotobooth.com #9, polaroidcam.com #4, tryphotobooth.com #1, polaroidcam.com #3, rollbooth.com #4 | measured with serper.dev |
| 2026-12-06 (Google) | 0/5 | free online photobooth no signup: absent; photo strip maker online free: absent; korean photobooth 4 cut online: absent; virtual photobooth for parties: absent; best online photo booth 2026: absent | rollbooth.com #1, rollbooth.com #1, rollbooth.com #8, polaroidcam.com #2, rollbooth.com #8 | measured with serper.dev |
| 2026-12-06 (Google) | 0/5 | free online photobooth no signup: absent; photo strip maker online free: absent; korean photobooth 4 cut online: absent; virtual photobooth for parties: absent; best online photo booth 2026: absent | rollbooth.com #1, polaroidcam.com #2, rollbooth.com #1, polaroidcam.com #3 | measured with serper.dev |
| 2026-12-06 (Google) | 0/5 | free online photobooth no signup: absent; photo strip maker online free: absent; korean photobooth 4 cut online: absent; virtual photobooth for parties: absent; best online photo booth 2026: absent | rollbooth.com #1, polaroidcam.com #7, tryphotobooth.com #9, rollbooth.com #1, polaroidcam.com #3, rollbooth.com #7 | measured with serper.dev |
| 2026-12-06 (Google) | 0/5 | free online photobooth no signup: absent; photo strip maker online free: absent; korean photobooth 4 cut online: absent; virtual photobooth for parties: absent; best online photo booth 2026: absent | rollbooth.com #3, polaroidcam.com #1, rollbooth.com #1, rollbooth.com #8, polaroidcam.com #3, tryphotobooth.com #7, rollbooth.com #5 | measured with serper.dev |
| 2026-12-06 (Google) | 0/5 | free online photobooth no signup: absent; photo strip maker online free: absent; korean photobooth 4 cut online: absent; virtual photobooth for parties: absent; best online photo booth 2026: absent | rollbooth.com #1, polaroidcam.com #9, tryphotobooth.com #7, rollbooth.com #1, polaroidcam.com #3, rollbooth.com #5, polaroidcam.com #7 | measured with serper.dev |
| 2026-12-06 (Google) | 0/5 | free online photobooth no signup: absent; photo strip maker online free: absent; korean photobooth 4 cut online: absent; virtual photobooth for parties: absent; best online photo booth 2026: absent | rollbooth.com #1, rollbooth.com #1, polaroidcam.com #3, rollbooth.com #5 | measured with serper.dev |
| 2026-12-06 (Google) | 0/5 | free online photobooth no signup: absent; photo strip maker online free: absent; korean photobooth 4 cut online: absent; virtual photobooth for parties: absent; best online photo booth 2026: absent | rollbooth.com #1, polaroidcam.com #2, rollbooth.com #1, rollbooth.com #8, polaroidcam.com #3 | measured with serper.dev |
| 2026-12-06 (Google) | 0/5 | free online photobooth no signup: absent; photo strip maker online free: absent; korean photobooth 4 cut online: absent; virtual photobooth for parties: absent; best online photo booth 2026: absent | rollbooth.com #1, polaroidcam.com #2, rollbooth.com #1, rollbooth.com #8, polaroidcam.com #2, rollbooth.com #4, polaroidcam.com #8 | measured with serper.dev |

**Until `check-live.mjs` says `serving`, these rows measure a parked domain, not
this site.** The number cannot move before DNS does. The next meaningful row is
the first one taken after the domain serves the build.

**Still true regardless of deployment:** a new domain with no external links does
not outrank an established one on content alone. The comparison page publishes a
repeatable measurement method, which is the one asset here another site has a
reason to cite.

**Backlinks:** consent to acquire them was given on 2026-12-04. What that cannot
cover is account creation and posting under your name, so the work splits:
directory and community submissions need you at the keyboard; the pages that
deserve links, the anchor text and the pitch text I can prepare. Link building
before the domain resolves would point at a parking page, so it waits for DNS.

