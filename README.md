# nowlin-org-public

Static site for [nowlin.org](https://nowlin.org). No build step, no third-party
scripts or fonts; each page is a self-contained HTML file.

## Pages

- `index.html` — home ("go outside")
- `calc/` — scientific/graphing calculator (hand-written parser, no `eval`)
- `chess/` — two-player chess board, autosaves to `localStorage`
- `sabacc/` — Sabacc card game
- `prices/` — ETH/gold/silver prices from CoinGecko and gold-api.com
- `contact/` — Signal contact card (no JavaScript)
- `goodnews/` — "The GitHub Gospel" plus Bible PDFs in several languages

## Running locally

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Conventions for new pages

- Carry a Content-Security-Policy meta tag and `<meta name="referrer" content="no-referrer">`.
  Note `frame-ancestors` cannot be set via meta; it needs a response header.
- No third-party fonts, scripts, or trackers. Use system font stacks.
- Render dynamic text with `textContent`/DOM nodes, not `innerHTML`.
- Validate third-party API values (`Number.isFinite`) before display.

## Checks

```sh
node tests/check.mjs
```

Validates CSP/referrer presence, no Google Fonts, no `innerHTML` in
chess/sabacc, and inline-script syntax. CI runs the same check on push.
