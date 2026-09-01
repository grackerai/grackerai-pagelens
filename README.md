# GrackerAI PageLens

A one-script-tag widget that puts a floating **Summarize** button on any site. Hovering it opens a
menu of AI providers (ChatGPT, Claude, Google AI Overview, Google AI Mode, Gemini, Grok, Copilot,
Perplexity); clicking one opens that provider in a new tab with a summarize prompt containing the
current page URL.

The pitch is answer-engine and generative-engine optimisation: readers already summarise your work
with an AI, and today that means pasting *something* into a chat box. This puts your URL and your
prompt into that conversation instead. It does not rank your page or promise a citation — it removes
the copy-paste step between your page and the answer engine.

- `widget/summarize.js` — widget source (no dependencies, renders inside a shadow root)
- `src/pages/index.astro` + `src/styles/tokens.css` + `public/configurator.js` — the landing page:
  configure on the left, the live tag sticky on the right, copy it, paste it
- `public/summarize.min.js` — build artifact, ~7.2 KB gzipped. Not committed; run
  `npm run widget` (or `npm run dev`/`npm run build`, which call it) to produce it

Six button styles ship in the box — `pill` (filled, the default), `circle` (icon-only FAB), `ghost`
(surface card), `glass` (frosted, blurs the page behind it), `square`, and `text` (no chrome). All
of them take the `data-accent` colour and both themes.

Five motion effects stack on top of any style via `data-effect`: `trail` (neon comet on the border),
`radar` (rotating beam with a tail), `glow` (pulsing halo), `shimmer` (highlight sweeping the edge),
and `ring` (expanding ping). The animated rings are a masked `::before` band, so they never cover the
button's own background, and everything stops under `prefers-reduced-motion: reduce`.

Every effect takes as many colours as you give it, at whatever thickness and speed:

```html
<script src="https://cdn.example.com/summarize.min.js"
        data-effect="trail"
        data-fx-colors="#ff0055,#ffcc00,#00e5ff,#7c3aed"
        data-fx-width="4px"
        data-fx-speed="1.4s"
        defer></script>
```

The colours are spread evenly across the effect's stops, so two colours give a clean neon comet and
five give a rainbow. `glow` also derives its halo from the first two.

Provider logos are inlined as SVG paths in `widget/summarize.js` (taken from
[@lobehub/icons-static-svg](https://github.com/lobehub/lobe-icons), MIT — see
[THIRD-PARTY.md](THIRD-PARTY.md)) so the widget makes no
network requests of its own. The marks are trademarks of their owners and are used here only to
label the link that opens each service. The landing page pulls the same icons from
`PageLens.svg(key)` rather than keeping a second copy.

## Develop

```bash
npm install
npm run dev      # builds the widget, then serves the landing page
npm test         # widget unit checks (URL building, positioning)
```

## Deploy

Site (Astro static → assets-only Cloudflare Worker):

```bash
npm run deploy
```

Widget to R2:

```bash
R2_BUCKET=my-bucket npm run deploy:widget
```

Serve the bucket through a custom domain (or a Worker) so it gets a long cache TTL, and set
`PUBLIC_CDN_URL` to that URL so the landing page emits the right snippet:

```bash
PUBLIC_CDN_URL=https://cdn.example.com/summarize.min.js npm run deploy
```

Version the object name (`summarize.v2.min.js`) rather than overwriting when you ship a breaking
change — embeds on other people's sites will cache the old one for a while.

## Embed options

Every option is a `data-*` attribute on the script tag:

| Attribute | Default | Notes |
|---|---|---|
| `data-position` | `bottom-right` | `top-left`, `top-center`, `top-right`, `middle-left`, `middle-right`, `bottom-left`, `bottom-center`, `bottom-right` |
| `data-offset` | `24px` | Distance from the screen edges for preset positions |
| `data-x` / `data-y` | — | Custom position; any CSS length. Set both to override `data-position` |
| `data-providers` | all but Perplexity | Comma-separated: `chatgpt,claude,aioverview,aimode,gemini,grok,copilot,perplexity` |
| `data-variant` | `pill` | Button style: `pill`, `circle`, `ghost`, `glass`, `square`, `text` |
| `data-effect` | `none` | Motion: `trail`, `radar`, `glow`, `shimmer`, `ring`. Stacks on any variant |
| `data-fx-colors` | accent + white | Comma-separated colours, spread evenly along the effect. Any count |
| `data-fx-width` | `2px` | Thickness of the animated border band |
| `data-fx-speed` | per effect | One cycle, e.g. `1.4s`. Omit to keep each effect's tuned default |
| `data-label` | `Summarize` | Button text (kept as the `aria-label` when `circle` hides it) |
| `data-accent` | `#2563eb` | Button colour |
| `data-theme` | `auto` | `auto`, `light`, `dark` |
| `data-open-on` | `hover` | `hover` or `click` (click/tap and keyboard always work) |
| `data-prompt` | see source | `{url}` and `{title}` are substituted |
| `data-manual` | — | Present: skip auto-mount, call `PageLens.mount(opts)` yourself |

```html
<script src="https://cdn.example.com/summarize.min.js"
        data-position="bottom-left"
        data-providers="chatgpt,claude,aimode"
        data-accent="#111111"
        defer></script>
```

## Caveats

- Providers differ in how well they prefill a prompt from a query string, and whether they will
  actually fetch the URL. ChatGPT, Claude, Grok, Copilot, Perplexity and Google (AI Overview /
  AI Mode) take a query parameter; Gemini's `?q=` is the least reliable of the set.
- The page must be publicly reachable for a provider to read it.
- Nothing is sent anywhere until a reader clicks a provider — no backend, no analytics.

## Licence

Not licensed for reuse yet — the source is public to read, but no open-source
licence has been chosen, so default copyright applies. A licence will be added
before this is meant to be forked or embedded from someone else's build.

The vendored provider icons carry their own MIT licence; see
[THIRD-PARTY.md](THIRD-PARTY.md).
