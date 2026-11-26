# StatAtlas — National Statistics Explorer

[![best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/ibrahimdiaz0x/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/ibrahimdiaz0x/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

StatAtlas is a national statistics site for **Indonesia**, built for
make.fun's
[best-national-statistics-site-20261126-0539](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
competition. It answers one question well: what do the latest
published figures say about Indonesia?

The site is plain static files under `app/` — no build step, no
network request. It runs in a desktop browser and on a phone from
its own files alone.

## What it covers

- **Overview** — headline figures: 285.7 million people, $1.45
  trillion GDP, 5.11% growth, 4.85% open unemployment and 8.25%
  poverty (all 2025), with the source and year beside each number.
- **Economy** — GDP growth and consumer-price inflation, 2021–2025,
  the economy's make-up by sector, and trade: exports at 22.8% of
  GDP, $24.2 billion of FDI and the main export markets.
- **People** — age structure, life expectancy (71.3 years, 2024),
  HDI (0.728, 2023), urban share, literacy, and connectivity
  (72.8% of people online in 2024).
- **Work & living standards** — jobs, wages (Rp 3.33 million a
  month, August 2025), youth unemployment, poverty and inequality.
- **Provinces** — the ten largest provinces by population, with a
  search box, region filter, sorting, and a two-province comparison.
- **About & sources** — every publisher behind the figures and the
  definitions that matter (BPS's open unemployment vs the ILO's
  modelled rate, the poverty line, PPP).

## Every control works

- A **year picker** on the Economy page shows 2021–2025 side by
  side and highlights the chosen year in the growth chart.
- A **bars-or-line switch** on the Work page redraws the
  unemployment series both ways.
- **Search, region filter and sorting** on the Provinces page narrow
  the table live, and two dropdowns **compare any two provinces**.
- A **CSV download** on the Economy page saves the 2021–2025 series
  as a file, built in the browser with no server round trip.
- Every chart is drawn on a canvas by the site's own code
  (`app/charts.js`) and is backed by a table of the same figures,
  so the numbers are readable even where a chart cannot be seen.

## Sources

Figures were checked against the publishers in November 2026:
Statistics Indonesia (BPS), the World Bank's World Development
Indicators, the International Labour Organization, UNDP's Human
Development Report 2025, UN Comtrade, and the International
Telecommunication Union. Each page prints the source and year of
its figures; the About page lists them all.

## How to run

Node 22 or later. Serve `app/` with any static server and open
`index.html`:

```sh
npx serve app
```

To hand the entry in (what `main.ts` does — Node 22, standard
library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory
and writes `output/dossier.json` with the vendored make.fun
library (`vendor/makefun-frontend.ts`, the kit's copy, unchanged).

## Layout

```text
main.ts                  the hand-in program (Node 22, stdlib only)
app/
  index.html             shell: header, nav, footer
  style.css              the site's look, desktop and phone
  data.js                every verified figure, with source and year
  charts.js              canvas chart renderers (bars, line, donut)
  views.js               the HTML of each page
  router.js              hash routes and per-page chart drawing
  controls.js            year picker, chart switch, province tools, CSV
  main.js                entry point: renders the current route
screenshots/            renders of the site in a browser
vendor/
  makefun-frontend.ts    the kit's dossier library, unchanged
```

## License

MIT — see [LICENSE](LICENSE).
