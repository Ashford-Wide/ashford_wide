# Template Architecture

Full reference: [Hugo templates](https://gohugo.io/templates/)

## Inheritance

All pages extend `layouts/_default/baseof.html` via `{{ define "main" }}` blocks:

```
baseof.html
  └── partial: head.html        (meta, CSS link, favicon, Open Graph tags, JSON-LD)
  └── block: head_extra         (defined per-template — e.g. event JSON-LD on event pages)
  └── partial: header.html      (sticky nav, logo, mobile toggle)
  └── block: main               (defined per-template)
  └── partial: footer.html      (3-column footer, social links, mobile nav JS)
```

`{{ block "head_extra" . }}{{ end }}` is defined in `baseof.html` directly (not inside `head.html`) so that page templates can override it. [Blocks inside partials do not participate in the template inheritance chain.](https://gohugo.io/templates/base/)

## Layout Files

| File | Purpose |
|------|---------|
| `layouts/index.html` | Homepage — hero, about section, upcoming events grid (first 3), membership CTA, member logo marquee, newsletter form |
| `layouts/events/list.html` | Events index — splits into upcoming/past using Hugo date comparisons; shows 3 most recent past events with a link to the full archive |
| `layouts/events/single.html` | Single event page with date/time/location meta panel; injects Event JSON-LD via `head_extra` |
| `layouts/events/past.html` | Full archive of all past events as a card grid, linked from the events index |
| `layouts/news/list.html` | News index — grid sorted by date descending, paginated (9 per page) |
| `layouts/news/single.html` | Single news article with breadcrumb |
| `layouts/_default/single.html` | Generic single page — page header + article content |
| `layouts/_default/business-directory.html` | Business directory — data-driven, category filter, JS filtering |
| `layouts/business-member/single.html` | Single business member profile page — hero image, logo + contact details panel, social icons row, optional intro prose, two-column promo section grid |
| `layouts/_default/list.html` | Default section list (fallback) |
| `layouts/sitemap.xml` | Custom sitemap — `<loc>` and `<lastmod>` only, no priority/changefreq |
| `layouts/404.html` | 404 page |

## Partials

Full reference: [Hugo partials](https://gohugo.io/templates/types/#partial)

| File | Purpose |
|------|---------|
| `partials/head.html` | `<head>` contents — charset, viewport, title, description, CSS, SVG favicon, canonical, Open Graph, org JSON-LD |
| `partials/header.html` | Sticky nav, logo, mobile hamburger |
| `partials/footer.html` | 3-column footer (light theme), logo, social links, nav JS |
| `partials/opengraph.html` | Open Graph + Twitter Card meta tags — used on all pages |
| `partials/event-time.html` | Formats `startTime`/`endTime` frontmatter into a display range (e.g. `10am–3pm`) |
| `partials/business-directory-item.html` | Renders one card in the business directory grid — contact details and social icons |
| `partials/featured-video.html` | Click-to-load Vimeo embed wrapper (works with `assets/js/vimeo-facade.js`) |
| `partials/homepage/*.html` | Seasonal/campaign promo blocks — one loaded on the homepage when `activePromo` is set in `hugo.toml` (see [Homepage Promotions](#homepage-promotions)) |
| `partials/jsonld/org.html` | Schema.org `Organization` JSON-LD — output on every page |
| `partials/jsonld/article.html` | Schema.org `NewsArticle` JSON-LD — output on news single pages via `head_extra` |
| `partials/jsonld/event.html` | Schema.org `Event` JSON-LD — output on event single pages via `head_extra` |
| `partials/jsonld/webpage.html` | Schema.org `WebPage` JSON-LD — output on default single pages via `head_extra` |
| `partials/jsonld/business-directory.html` | Schema.org `CollectionPage`/`ItemList` of `LocalBusiness` entries — output on the business directory page |

> [!NOTE]
> `partials/jsonld/closures.html` also exists in the repo but is not called from any template — it's dead code left over from an earlier version of the road closures page. See [docs/technical/known_gaps_future_work.md](../known_gaps_future_work.md).

## Shortcodes

Full reference: [Hugo shortcodes](https://gohugo.io/shortcodes/) · [Custom shortcode templates](https://gohugo.io/templates/shortcode/)

| File | Purpose |
|------|---------|
| `shortcodes/param.html` | Outputs a site param by name — use in Markdown content to reference `hugo.toml` values without hardcoding them |
| `shortcodes/image.html` | Wraps `partials/image.html` for use directly in Markdown content — see [docs/technical/hugo/images.md](images.md) |
| `shortcodes/paypal-donate.html` | General PayPal donation embed — used on the support page |
| `shortcodes/paypal-banner.html` | Donation banner variant |
| `shortcodes/paypal-business-annual.html` | PayPal business membership button — annual billing |
| `shortcodes/paypal-business-monthly.html` | PayPal business membership button — monthly billing |
| `shortcodes/paypal-flags.html` | PayPal button for sponsoring a St George's flag |
| `shortcodes/paypal-poppy.html` | PayPal button for sponsoring a Remembrance poppy |
| `shortcodes/paypal-rememberance.html` | PayPal donation button for Remembrance Day |
| `shortcodes/paypal-raffle.html` | PayPal hosted button (newer `HostedButtons` SDK) for buying Christmas raffle tickets |
| `shortcodes/team.html` | Renders the About page team list from `data/team.yaml` with Schema.org `Person` microdata |
| `shortcodes/carousel.html` | Image carousel/slider |
| `shortcodes/flag-grid.html` | Grid of sponsored St George's flags (town-flags page) |
| `shortcodes/aed-map.html` | Leaflet map of defibrillator locations, reads `static/geojson/aed.geojson` |
| `shortcodes/christmas-market-map.html` | Leaflet map of the Christmas Market, reads `static/geojson/christmas.geojson` (normally the Event Site Planner's website export). Zones are shaded in their `fill` colour when it's a valid `#rrggbb`, else site green `#287d3d`; features with `kind: "pitch"` are drawn as white outlined stall rectangles (orange `#ffc999` if `cooking`); points with an `emoji` property show that emoji, other points a default pin. Popups show the escaped `name`, plus category / "Hot food" / zone for stalls; unnamed features are skipped. Tiles upscale past z19 to z21 so 3 m stalls are tappable. Files without `kind`/`fill` (hand-made in geojson.io) render as before |
| `shortcodes/pin-map.html` | Leaflet pin/marker map (used for the virtual poppy wall, reads `static/geojson/poppies-2025.geojson`) |
| `shortcodes/road-closure-map.html` | Leaflet map of Remembrance Sunday road closures — see [docs/technical/remembrance_map.md](../remembrance_map.md) |
| `shortcodes/location-pin.html` | Small inline map-pin icon linking to a Google Maps Place ID |
| `shortcodes/membership-tiers.html` | Membership tier comparison cards |
| `shortcodes/sponsor-a-poppy.html` | Sponsor-a-poppy call-to-action block |
| `shortcodes/join-us-button.html` | Standard "Join Us" CTA button |
| `shortcodes/support-us-button.html` | Standard "Support Us" CTA button |
| `shortcodes/doc-button.html` | Button linking to a downloadable document |
| `shortcodes/last-updated.html` | Outputs a page's last-modified date |
| `shortcodes/instagram-embed.html` | Custom Instagram embed (loads Instagram's own `embed.js`) — see note below |

**`param` shortcode usage** — reference any `[params]` key from `hugo.toml` inside content Markdown:
```markdown
[{{< param "email" >}}](mailto:{{< param "email" >}})
[Facebook]({{< param "facebook" >}})
```
This keeps email addresses and social URLs in sync with `hugo.toml` across all content files.

**Instagram embeds** — Hugo has a [built-in instagram shortcode](https://gohugo.io/shortcodes/instagram/) and `hugo.toml` enables [simple mode](https://gohugo.io/shortcodes/instagram/#privacy) for it (`[privacy.instagram] simple = true`, avoiding the need for an oEmbed access token):
```markdown
{{< instagram POST_ID >}}
```
However, no content currently uses the built-in shortcode. Instead the site has a separate custom shortcode, `shortcodes/instagram-embed.html`, which loads Instagram's own `embed.js` script directly (bypassing simple mode). If you need to embed an Instagram post, check which of the two is actually wired up where you're adding it — don't assume the `[privacy.instagram]` config applies, since it only affects the built-in shortcode.

## Key Template Patterns

**Accessing data files** — use `site.Data` ([data templates reference](https://gohugo.io/functions/hugo/data/)):
```go
{{ $businesses := site.Data.businesses }}
```

Note: the homepage member logo marquee (`layouts/index.html`) is driven by `site.Data.businesses` filtered to entries with a `logo` set. There is no `data/members.yaml` file or CMS collection — see [docs/technical/hugo/data_files.md](data_files.md).

**Event date filtering:**
```go
{{- $events := where .Site.RegularPages "Section" "events" -}}
{{- $upcoming := (where $events ".Date" "ge" now).ByDate -}}
{{- $past := (where $events ".Date" "lt" now).ByDate.Reverse -}}
```

**Homepage upcoming events (first 3 only):**
```go
{{- $upcoming := where (where .Site.RegularPages "Section" "events") ".Date" "ge" now -}}
{{- $upcoming = $upcoming | first 3 -}}
```

**Custom layout for a content page** — set in front matter:
```yaml
layout: "business-directory"
```
Hugo looks for `layouts/_default/business-directory.html`.

**Rendering event time range:**
```go
{{ partial "event-time.html" . }}
```
Outputs nothing if `startTime` is not set. Outputs `10am` if only `startTime` is set. Outputs `10am–3pm` if both `startTime` and `endTime` are set.


## Homepage Promotions

Seasonal or campaign-specific promotional blocks can be added to the homepage without touching `index.html`. Each promotion is a self-contained partial in `layouts/partials/homepage/`. One or more can be activated via `hugo.toml`.

### Enabling a promo

Set `activePromo` in `hugo.toml` to the filename of the partial (without `.html`):

```toml
[params]
  activePromo = "best-dressed-window"
```

To show several promos, use a list — they render in the order given:

```toml
  activePromo = ["christmas-raffle", "santas-grotto"]
```

Set it to an empty string (or omit it) to show nothing:

```toml
  activePromo = ""
```

The blocks render between the hero and the Upcoming Events section on the homepage.

### Adding a new promo

Create a new file in `layouts/partials/homepage/`, e.g. `layouts/partials/homepage/summer-festival.html`, then set `activePromo = "summer-festival"` in `hugo.toml` and redeploy.

### Existing promos

| File | Campaign |
|------|----------|
| `partials/homepage/best-dressed-window.html` | Best Dressed Window & Best Dressed Christmas Tree voting |
| `partials/homepage/business-network-event.html` | Business Networking event RSVP |
| `partials/homepage/christmas-raffle.html` | Christmas Fundraiser tickets |
| `partials/homepage/remembrance.html` | Remembrance |
| `partials/homepage/santas-grotto.html` | Santa's Grotto booking (TryBooking). Image is optional — it appears once `assets/images/events/christmas/santa-grotto.JPG` exists |
| `partials/homepage/summer-fair.html` | Summer Fair |

### How it works

`layouts/index.html` contains:

```go
{{- range slice | append .Site.Params.activePromo -}}
  {{- with . -}}{{- partial (printf "homepage/%s.html" .) $ -}}{{- end -}}
{{- end -}}
```

`slice | append` turns a single string into a one-item list and leaves a list as it is, so both forms work. `with` skips empty values, so `""` loads nothing. For each slug, Hugo resolves the partial path at build time — an invalid name will cause a build error, catching typos early.

## Navigation

The header nav is hardcoded in `layouts/partials/header.html` (not data-driven). Current structure:

- About Us
- Events
- Remembrance *(conditional — see below)*
- News
- Membership
- Business Directory
- Contact Us

The "SUPPORT US" button links to `/support`.

### Remembrance nav item

The Remembrance link is controlled by `showRemembrance` in `hugo.toml`. Set it to `true` to show the link in the nav, `false` to hide it. This allows the link to be enabled seasonally without a template change — just update `hugo.toml` and redeploy.

## Business Member Pages

Individual business member profile pages would live in `content/business-member/` and render with `layouts/business-member/single.html`. Hugo picks this template automatically because the section name (`business-member`, the top-level folder under `content/`) matches the layout directory name — no `layout:` front matter override is needed.

`{{ define "head_extra" }}` on this template injects Schema.org `WebPage` JSON-LD via `partials/jsonld/webpage.html`, same as the generic `_default/single.html` template.

`business-member` is not currently a managed collection in `static/admin/config.yml` — the `pages` collection only reaches top-level files directly in `content/`, which does not include `content/business-member/` (see [docs/editorial/cms_collections.md](../../editorial/cms_collections.md)). Adding a dedicated Sveltia collection for this content type would need a new `folder` collection entry mirroring the `events`/`news` pattern.

> [!CAUTION]
> `content/business-member/` currently contains no pages — the one example page that used to live here (`timeless-ims.md`) was created and then deleted, and no business currently has a dedicated profile page. See [docs/technical/known_gaps_future_work.md](../known_gaps_future_work.md).

See [docs/editorial/business_pages.md](../../editorial/business_pages.md) for front matter fields, page structure, and how to add a new one.
