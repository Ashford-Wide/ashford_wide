# SEO

## Schema.org / JSON-LD

Two or three JSON-LD blocks are output per page:

| Partial | Output on | Type |
|---------|-----------|------|
| `partials/jsonld/org.html` | Homepage only (via `head.html`) | [`Organization`](https://schema.org/Organization) |
| `partials/jsonld/article.html` | News single pages (via `head_extra` in `news/single.html`) | [`Article`](https://schema.org/Article) |
| `partials/jsonld/event.html` | Event single pages (via `head_extra`) | [`Event`](https://schema.org/Event) |
| `partials/jsonld/webpage.html` | Default single pages, business member pages, and the virtual poppy wall (via `head_extra`) | [`WebPage`](https://schema.org/WebPage) |
| `partials/jsonld/breadcrumb.html` | Every page and section except the homepage and 404 (via `head.html`) | [`BreadcrumbList`](https://schema.org/BreadcrumbList) |
| `partials/jsonld/business-directory.html` | The business directory page | [`CollectionPage`](https://schema.org/CollectionPage) / [`ItemList`](https://schema.org/ItemList) of [`LocalBusiness`](https://schema.org/LocalBusiness) |

The breadcrumb trail is schema only; no breadcrumbs are shown on the page. It runs Home › section › page, built from `.Ancestors`. Ancestors with no URL are skipped, which leaves out the `content/events/<year>/` and `content/news/<year>/` folders (they're set to `render: never`). On `/news/page/2/` etc. the trail is Home › News.

> [!NOTE]
> A fifth file, `partials/jsonld/closures.html`, exists in the repo but isn't called from any template — it's dead code from an earlier version of the road closures page. See [docs/technical/known_gaps_future_work.md](known_gaps_future_work.md).

### Organisation JSON-LD fields

Output on every page via `partials/jsonld/org.html`.

| Field | Source | Notes |
|-------|--------|-------|
| `@id` | `baseURL` | `#organization` appended to the site's base URL — stable graph node identifier |
| `@type` | hardcoded | `Organization` |
| `additionalType` | hardcoded | [Wikidata Q5154974](https://www.wikidata.org/wiki/Q5154974) — community interest company |
| `name` | `site.Title` | |
| `legalName` | `params.legalName` | |
| `url` | `baseURL` | Trailing slash stripped |
| `description` | `params.description` | Omitted if blank |
| `logo` | `params.logo` | Absolute URL, processed through the image pipeline — omitted if blank |
| `foundingDate` | `params.foundingDate` | Omitted if blank |
| `email` | `params.email` | Omitted if blank |
| `identifier` | `params.companyNumber` | `PropertyValue` with a Companies House URL — entire block omitted if blank |
| `companyRegistration` | `params.companyNumber` | Same value as `identifier.value`, set alongside it — omitted if blank |
| `knowsAbout` | hardcoded | Community Development ([Wikidata Q5154974](https://www.wikidata.org/wiki/Q5154974)) |
| `areaServed` | hardcoded + generated | A `City` node (Ashford, [Wikidata Q725270](https://www.wikidata.org/wiki/Q725270)) plus a `Place` node whose `geo` is a `GeoShape` polygon computed at build time from `assets/geo/ashford.geojson` |
| `sameAs` | `params.facebook`, `.twitter`, `.instagram`, `.linkedin`, `.googleBusinessProfile`, plus the Companies House URL if `companyNumber` is set | Omitted entirely if none are present |
| `contactPoint` | `params.email` | `ContactPoint` with `contactType: "customer service"` — omitted if `email` is blank |
| `potentialAction` | hardcoded + `baseURL` | `DonateAction` with `recipient` set to the org and `target` pointing to `/support/` |

There is no `slogan`, `telephone`, or `address` field in the Organization JSON-LD, and no matching `slogan`/`phone`/`address.*` params exist in `hugo.toml` — the organisation's postal address is not currently exposed as structured data anywhere on the site.

### Article JSON-LD fields

Full reference: [Schema.org/Article](https://schema.org/Article)

Output on news single pages via `partials/jsonld/article.html`, included through `head_extra` in `layouts/news/single.html`. Uses `Article` rather than `NewsArticle` — Google reserves top `NewsArticle` rich-result features for verified Google News publishers, and `Article` triggers the same Search Console enhancement reports without that requirement.

| Field | Source | Notes |
|-------|--------|-------|
| `@type` | hardcoded | `Article` |
| `headline` | `.Title` | |
| `datePublished` | `.Date` | ISO-8601 datetime |
| `dateModified` | `.Lastmod` | ISO-8601 datetime — falls back to `.Date` if `lastmod` not set in front matter |
| `url` | `.Permalink` | |
| `mainEntityOfPage` | `.Permalink` | `WebPage` node with `@id` set to the page's permalink |
| `wordCount` | `.WordCount` | Computed by Hugo |
| `publisher` | Site config | `Organization` with name, URL, and `logo` (`ImageObject`, PNG) from `hugo.toml` |
| `author` | `author` param or site config | Defaults to the site `Organization`; if `author` front matter is set, outputs an `Organization` node with that name instead (not a `Person` — the field is used for things like "Ashford Wide Team", not individual bylines) |
| `description` | `.Description` | Omitted if blank |
| `image` | `image` param | Absolute URL — falls back to `params.ogImage` (the site-wide default) if not set, so `image` is always present |

### Event JSON-LD fields

Full reference: [Schema.org/Event](https://schema.org/Event)

| Field | Source | Notes |
|-------|--------|-------|
| `name` | `.Title` | |
| `startDate` | `date` + `startTime` | ISO-8601 — `2026-07-11T10:00` if time set, `2026-07-11` otherwise |
| `endDate` | `date` + `endTime` | Only output if `endTime` is set |
| `eventStatus` | `eventStatus` param | Defaults to `EventScheduled` — see [EventStatusType](https://schema.org/EventStatusType) |
| `eventAttendanceMode` | `attendanceMode` param | Defaults to `OfflineEventAttendanceMode` — see [EventAttendanceModeEnumeration](https://schema.org/EventAttendanceModeEnumeration) |
| `location.name` | `location` param | |
| `location.address` | Always set | Locality/region hardcoded to Ashford, Surrey, GB; `streetAddress` from `address` param if set |
| `location.hasMap` / `location.sameAs` | `placeId` param | Google Maps search URL built from `location` + `placeId` — omitted if `placeId` not set |
| `description` | `.Description` | |
| `image` | `image` param | Absolute URL |
| `url` | `.Permalink` | |
| `organizer` | `organiser`/`organiserUrl` params, else site config | If `organiser` front matter is set, outputs that name (with `organiserUrl` as its `url` if also set) instead of the default Ashford Wide `Organization` |

### WebPage JSON-LD fields

Full reference: [Schema.org/WebPage](https://schema.org/WebPage)

Output on default single pages (about, support, volunteer, membership, etc.), business member pages, and the virtual poppy wall via `partials/jsonld/webpage.html`. Pages under `news/` and `events/` use their own specific types and are unaffected.

| Field | Source | Notes |
|-------|--------|-------|
| `@type` | hardcoded | `WebPage` |
| `name` | `.Title` | |
| `url` | `.Permalink` | |
| `inLanguage` | `.Site.Language.Locale` | `en-GB`, from the `locale` key in `hugo.toml` |
| `wordCount` | `.WordCount` | Computed by Hugo |
| `publisher` | Site config | Name and URL from `hugo.toml` |
| `copyrightHolder` | `params.legalName` | `Organization` node |
| `description` | `.Description` | Omitted if blank |
| `datePublished` | `date` front matter | ISO-8601 — omitted if not set |
| `dateModified` | `lastmod` front matter | ISO-8601 — omitted if not set |
| `lastReviewed` | `lastmod` front matter | Date only (`YYYY-MM-DD`) — omitted if `lastmod` not set |
| `image` | `image` param | Absolute URL, processed through the image pipeline — omitted if not set |

To enable date fields on a page, add `date` and `lastmod` to its front matter:

```yaml
date: 2024-01-01
lastmod: 2026-04-06
```

### Team microdata

The About page team list (`layouts/shortcodes/team.html`) annotates each person with HTML microdata using [Schema.org `Person`](https://schema.org/Person):

| Attribute | Element | Property |
|---|---|---|
| `itemscope itemtype="https://schema.org/Person"` | `<li>` | declares the entity |
| `itemprop="name"` | `<strong>` | person's name |
| `itemprop="jobTitle"` | `<span>` | role/title |
| `itemprop="sameAs"` | each social `<a>` | links to their identity on LinkedIn, Instagram, Facebook, Twitter |

Team data is sourced from `data/team.yaml`. Social profile links are optional per person.

### SUPPORT US microdata

The SUPPORT US button is annotated with HTML microdata using [Schema.org `DonateAction`](https://schema.org/DonateAction):

```html
<div itemprop="potentialAction" itemscope itemtype="https://schema.org/DonateAction">
  <a itemprop="url" href="/support" ...>SUPPORT US</a>
</div>
```

## Open Graph & Social Previews

All pages output [Open Graph](https://ogp.me/) and [Twitter/X Card](https://developer.twitter.com/en/docs/twitter-for-websites/cards/overview/abouts-cards) meta tags via `layouts/partials/opengraph.html`, included from `head.html`.

### Titles and canonical URLs

`layouts/partials/seo-meta.html` returns the page title and canonical URL. Both `head.html` (`<title>`, `rel="canonical"`) and `opengraph.html` (`og:title`, `og:url`) use it. On paginated news pages (`/news/page/2/` onwards) the canonical points at that page rather than `/news/`, and the title gains "– Page N", so each page is indexed separately.

The paginator comes from `layouts/partials/news-paginator.html`. Both `news/list.html` and `seo-meta.html` call it, because `head.html` renders before the list template and Hugo errors if two different paginators are built for one page. Change the news query in that partial only.

### Image priority

1. Page-level `image:` frontmatter param (news/events)
2. `site.Params.ogImage` — the site-wide default (`/images/og-default.jpg`)

### `og:type` by section

- `article` — news pages (also outputs `article:published_time` and `article:author`)
- `website` — all other pages

### Image dimensions

`og:image:width` and `og:image:height` come from `layouts/partials/og-image.html`. It processes the image the same way `image.html` does for social images (JPEG, capped at 2000px wide), so both resolve to the same generated file. The tags are left out if the image isn't a Hugo asset under `assets/`.

**`twitter:card`** is set to `summary_large_image` when an image is available, otherwise `summary`.

The default OG image (`/images/og-default.jpg`) should be 1200×630px and under 600KB ([Facebook: Images in Link Shares](https://developers.facebook.com/docs/sharing/webmasters/images/) & [WhatsApp: Link Previews](https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews/)).

## Markdown for agents

Since content already originates as markdown (`content/**/*.md`), the site publishes it directly as static markdown files rather than converting rendered HTML back to markdown at request time (the approach used by [Cloudflare's markdown-for-agents feature](https://developers.cloudflare.com/fundamentals/reference/markdown-for-agents/)). This is a plain Hugo output format — no Worker, no runtime content negotiation, no HTML→MD conversion library.

### How it works

- `hugo.toml` registers a `MARKDOWN` output format (`text/markdown`, `.md` suffix) enabled on `page` and `section` kinds, plus an `LLMSTXT` output format (`text/plain`, baseName `llms`) enabled on `home`, producing a root-level `/llms.txt` index.
- Every content page gets a `.md` sibling next to its `index.html` (e.g. `/news/some-post/index.md`), built from templates in `layouts/**/*.md` that mirror the existing `.html` layout structure (`_default/single.md`, `news/single.md`, `events/single.md`, etc.).
- `layouts/partials/head.html` links each page's markdown alternate via `<link rel="alternate" type="text/markdown">`; the home page links `/llms.txt` instead.
- `static/_headers` sets `Content-Type: text/markdown; charset=utf-8` explicitly for `.md` files and `/llms.txt`, as a safety net alongside Cloudflare's own mime-type inference.
- `static/_headers` also adds `Link: <https://www.ashfordwide.com/<path>/>; rel="canonical"` to every `/<path>/index.md`, using Cloudflare's `:splat` placeholder. Search engines then treat the HTML page as the original and don't index the markdown copy as a duplicate.
- `layouts/robots.txt` already advertises `Content-Signal: ai-train=yes, ai-input=yes`, so no change was needed there to permit agent access.

### `/llms.txt` contents

`layouts/index.llms.txt` is written for agents that read only this file. It includes:

- **Key facts:** location, what Ashford Wide does, funding, founding year, company number and contact. These come from `hugo.toml` params where they exist. The location line says "Not Ashford in Kent" on purpose.
- **Upcoming events in full:** date, time, location, description and any cancelled or postponed status. These refresh with the daily rebuild.
- **Links:** the calendar feed, a fixed list of key pages, and the Remembrance section's pages. A page that's a draft or missing is skipped.
- **Search:** how to use the agent search endpoint.
- **`## Optional`:** the events and news indexes and the 10 latest news articles. In the llms.txt format, agents may skip this section when short of context.

The key pages list and the "What we do" line are hard-coded in the template. Update them when the site's main pages change.

### Event status in markdown

Event markdown (`events/single.md`, `events/list.md`, `/llms.txt`) states each event's status, so agents don't have to work it out from the date. Search results include past events, so this matters. `layouts/partials/event-status.html` works out the status, using the same cutoff as the HTML events list:

| Front matter / date | Status shown |
|---|---|
| `cancelled: true` or `eventStatus: EventCancelled` | Cancelled |
| `eventStatus: EventPostponed` | Postponed (new date to be confirmed) |
| `eventStatus: EventRescheduled`, still upcoming | Upcoming (rescheduled — the date shown is the new date) |
| `eventStatus: EventMovedOnline`, still upcoming | Upcoming (moved online) |
| Date later than 24 hours before the build | Upcoming |
| Otherwise | Finished (this event has already taken place) |

Status is fixed at build time, so the daily rebuild ([deployment.md](deployment.md)) moves events from Upcoming to Finished.

### Serving markdown on `Accept: text/markdown`

Some agents request pages with `Accept: text/markdown`. Pages can't vary its response by request header, so a **Cloudflare URL Rewrite Rule** serves the static `.md` file instead. This is dashboard configuration, not something in this repo. In the `ashfordwide.com` zone, go to **Rules → Overview → Create rule → URL Rewrite Rule** and create the two rules below. They can't both match one request, so their order doesn't matter.

1. **Markdown for agents — pages**
   - *If incoming requests match* → **Custom filter expression** → **Edit expression**:
     ```
     any(http.request.headers["accept"][*] contains "text/markdown")
     and ends_with(http.request.uri.path, "/")
     and http.request.uri.path ne "/"
     and not starts_with(http.request.uri.path, "/admin/")
     and not starts_with(http.request.uri.path, "/news/page/")
     ```
   - *Path* → Rewrite to → Dynamic: `concat(http.request.uri.path, "index.md")`
   - *Query* → Preserve
2. **Markdown for agents — homepage**
   - *If incoming requests match* → **Custom filter expression**: `any(http.request.headers["accept"][*] contains "text/markdown") and http.request.uri.path eq "/"`
   - *Path* → Rewrite to → Static: `/llms.txt`
   - *Query* → Preserve

The exclusions cover the only HTML pages with no `.md` version: `/admin/` and the news pagination pages. Browsers never send `text/markdown` in `Accept`, so ordinary visitors are unaffected. `static/_headers` sets `Vary: Accept` on every response so other caches key on the header. Cloudflare's own cache keys on the rewritten path, so it doesn't need this.

To check it's working:

```
curl -sI -H "Accept: text/markdown" https://www.ashfordwide.com/about/ | grep -i "content-type\|link"
```

The response should show `text/markdown`, the canonical `Link` header and `Vary: Accept`. The introduction in `layouts/index.llms.txt` tells agents about this behaviour. If the rules are ever removed, take that sentence out too.

### Content and shortcode handling

The markdown templates use `.RawContent` (the literal markdown source) rather than `.Content` (which is always HTML, regardless of output format). Because `.RawContent` skips shortcode rendering, `{{< shortcode >}}` calls would otherwise appear as literal, unevaluated syntax. `layouts/partials/markdown-body.md` handles this with a series of regexp substitutions before any `.md` template outputs the body:

| Shortcode | Markdown equivalent |
|---|---|
| `{{< param "x" >}}` | Resolved value from `site.Params` |
| `{{< image src=".." alt=".." >}}` | `![alt](src)` |
| `{{< location-pin name=".." placeId=".." >}}` | A Google Maps link |
| `{{< doc-button href=".." text=".." >}}` | A markdown link |
| `{{< last-updated >}}` | `_Last updated: <month year>_` from `.Lastmod` |
| Anything else (`carousel`, `paypal-*`, `membership-tiers`, `flag-grid`, `pin-map`, `road-closure-map`, `aed-map`, `ms-form`, `sponsor-a-poppy`, …) | Dropped — no meaningful markdown equivalent for interactive/visual widgets |

This is a template-level partial, not a general-purpose HTML→markdown converter — a fine, low-risk trade-off given the small, known set of shortcodes actually used in content. Adding a new shortcode that should render inline in markdown output requires adding a case to `markdown-body.md`; otherwise it silently degrades to being stripped.

Pages with no dedicated `.md` template (e.g. `content/business-directory.md`, the virtual poppy wall) fall back to `_default/single.md`, which just emits their raw front matter/body — harmless since those pages carry little prose content themselves (the real content is data-driven/interactive).

### Homepage `Link` headers

Per [RFC 8288](https://www.rfc-editor.org/rfc/rfc8288) and [RFC 9727 §3](https://www.rfc-editor.org/rfc/rfc9727#section-3), the homepage response also carries an HTTP-level `Link` header (set in `static/_headers`, not just the `<link>` tags in `<head>`) so agents doing a headers-only request can discover machine-readable resources without parsing HTML:

```
Link: </.well-known/api-catalog>; rel="api-catalog", </llms.txt>; rel="describedby"
```

- `rel="api-catalog"` points at the [RFC 9727](https://www.rfc-editor.org/rfc/rfc9727) API catalog at `/.well-known/api-catalog` — see `static/.well-known/api-catalog`. Its only `item` is the `/.well-known/search` endpoint provided by [Search for Agents](#search-for-agents-well-knownsearch); keep the catalog in sync if that feature is ever turned off.
- `rel="describedby"` points at `/llms.txt`, the same markdown index described above.
- `service-desc`/`service-doc` (also registered relation types for this use case) are intentionally not used — they describe an actual API specification/documentation, and this site doesn't publish one.

## Events calendar feed (`/events/calendar.ics`)

Every event, past and upcoming, is published as an [iCalendar (RFC 5545)](https://www.rfc-editor.org/rfc/rfc5545) feed. People can subscribe to it in calendar apps, and agents and listings sites can read it without parsing pages.

- `hugo.toml` overrides Hugo's built-in `calendar` output format, setting `baseName = "calendar"` and `protocol = "https://"`. Without the protocol override, `.Permalink` gives `webcal://`.
- It's enabled only on the events section, through `outputs` in `content/events/_index.md`. That file isn't edited in the CMS.
- The template is `layouts/events/list.calendar.ics`. `partials/ics-escape.html` escapes text, and `partials/ics-fold.html` folds lines at 75 bytes without splitting a UTF-8 character. Lines are joined with CRLF as the spec requires.
- Times in front matter are UK local and are converted to UTC (`Z`), which handles BST/GMT without a `VTIMEZONE` block. An event without a valid `startTime` becomes an all-day event. An `endTime` at or before `startTime` is taken to mean the next day.
- `UID` comes from the page path (e.g. `events-christmas-market-2026@www.ashfordwide.com`). Renaming an event file changes its UID, so subscribers see it as a new event.
- `STATUS` comes from `event-status.html`: `CANCELLED` (and the summary gets a "CANCELLED:" prefix), `TENTATIVE` for postponed, otherwise `CONFIRMED`.
- `LOCATION` gets ", Ashford" and ", Surrey" added when they're missing, so calendar apps and map lookups don't place events in Ashford, Kent.
- The feed is linked from `<link rel="alternate" type="text/calendar">` on the homepage and events pages, from `/events/index.md`, and from `/llms.txt`. `static/_headers` sets `Content-Type: text/calendar`.

## Search for agents (`/.well-known/search`)

The site uses Cloudflare's [Search for Agents](https://blog.cloudflare.com/search-for-agents/) feature, which gives AI agents a search endpoint on our own domain. It is a **zone-level setting in the Cloudflare dashboard, not something in this repo**. It was enabled through the zone's Quick Actions. Cloudflare crawls the live site into an AI Search instance, which you can find under **AI → AI Search** in the account. Reranking, cache and recrawl settings are changed there.

What Cloudflare provides at the edge, with no code in this repo:

- `GET /.well-known/search?q=<query>`, which returns matching page excerpts as markdown with relevance scores. A `QUERY` request with the query in the body does the same search.
- `agent:` meta tags injected into the `<head>` of every HTML response, describing the endpoint. They don't appear in our templates or in `hugo server` output.

What the repo does to advertise the endpoint:

- `static/.well-known/api-catalog` lists `/.well-known/search` as its only `item`.
- `layouts/index.llms.txt` has a "Search" section describing the endpoint.

Notes:

- The endpoint is served by Cloudflare before requests reach Pages, so nothing should be placed at `static/.well-known/search`.
- The index is built from the rendered HTML, so past events are indexed alongside upcoming ones. Agents need to check dates in the excerpts.
- Usage is billed under AI Search pricing, which includes a free allowance. This site is small enough to stay well within it.
- Agent access is still subject to the zone's bot management, AI Crawl Control and WAF rules. If search returns nothing, check that those aren't blocking the indexing crawler.
- `/.well-known/agent-skills/index.json` deliberately still lists no skills (see `security.md`). The search endpoint is advertised through the API catalog and `llms.txt` instead.
