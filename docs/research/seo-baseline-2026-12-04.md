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
  redirect health, and visibility in Perplexity's index — all reproducible.
- **Cannot:** Google or Bing positions. Those need a SERP API (DataForSEO,
  SerpApi) or Search Console, i.e. a credential only the user can supply. Any
  claim about "ranking higher on Google" without one of those is unsupported.

## 6. Re-measuring

```bash
node scripts/maintenance.mjs          # build + 5 checks, appends to maintenance-log.md
node scripts/competitor-baseline.mjs  # refresh rivals, prints only what changed
```

Ranking refresh: run the five queries through the `perplexity.search_web` tool and
append the result set to this file. The weekly automation does both.

**Known tool gap:** the `camofox-browser` MCP is configured but its server is
down (`camofox error: fetch failed`), so the browser side uses `chrome-devtools`
instead.

## Ranking history

Rows are appended by the weekly report. "Hit" means `snapgrid.app` appeared in the
top 10 for that query in Perplexity's index. This is not Google.

| Date | Hits | Which query | Rivals present | Note |
|---|---|---|---|---|
| 2026-12-04 (baseline) | 0/5 | — | BopBooth 2, RollBooth 1 | before any content work |
| 2026-12-04 (after 5 guides) | 0/5 | — | BopBooth 2, RollBooth 1, flashbackbooth.me 1 | 48 pages live after `b0b6e4d`; new pages not indexed yet, and Perplexity is not Google |
| 2026-12-04 (after 8 guides) | 0/5 | — | BopBooth 2, RollBooth 1, flashbackbooth.me 1 | 51 pages live after `3f13658`; no external links acquired, so no authority signal changed |

**What would move the number:** the new guides target `virtual photobooth
for parties`, bachelorette, corporate, graduation, phone/webcam, wedding,
birthday and hen-party queries. Index lag means a same-day re-check cannot show
a change, and a 23-page site with no external links does not outrank an
established domain on content alone. The comparison page now publishes a
repeatable measurement method, which is the only asset here another site has a
reason to cite.

**Blocked on the user for backlinks:** acquiring external links needs accounts
and approval on other people sites (directories, forums, supplier listings,
partner blogs). I will not create accounts or post on your behalf. If you want
links, the cheapest legitimate route is: your own social profiles and portfolio,
a supplier or venue page that lists tools, and one or two community answers
where the booth is genuinely relevant.


