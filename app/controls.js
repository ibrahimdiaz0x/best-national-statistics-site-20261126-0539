// StatAtlas controls — the wiring behind the page controls.
//
// Each function takes over one control after its page renders:
// the year picker, the bars-or-line switch, the province finder,
// the province comparison, and the CSV download. No control talks
// to the network; everything it shows is already in data.js.

import { PROVINCES, SERIES, YEARS } from './data.js';
import { drawBars, drawLine } from './charts.js';

// The economy page's year picker: one definition list per year.
export function wireYearPicker() {
  const pick = document.getElementById('year-pick');
  const facts = document.getElementById('year-facts');
  if (!pick || !facts) return;
  const showYear = (year) => {
    const i = YEARS.indexOf(Number(year));
    if (i < 0) return;
    const row = (label, value) => `<div><dt>${label}</dt><dd>${value}</dd></div>`;
    facts.innerHTML =
      row('GDP growth', `${SERIES.gdpGrowth.values[i]}%`) +
      row('Consumer price inflation', `${SERIES.cpi.values[i]}%`) +
      row('Open unemployment (TPT)', `${SERIES.unemploymentBps.values[i]}%`) +
      row('Poverty rate', `${SERIES.poverty.values[i]}%`);
    const growthCanvas = document.getElementById('chart-growth');
    if (growthCanvas) drawBars(growthCanvas, YEARS.map(String), SERIES.gdpGrowth.values, { highlight: i });
  };
  pick.addEventListener('change', () => showYear(pick.value));
  pick.value = String(YEARS[YEARS.length - 1]);
  showYear(pick.value);
}

// The work page's bars-or-line switch, redrawing the same series.
export function wireChartKind() {
  const kind = document.getElementById('chart-kind');
  const canvas = document.getElementById('chart-jobs');
  if (!kind || !canvas) return;
  const draw = () => {
    if (kind.value === 'line') drawLine(canvas, YEARS.map(String), SERIES.unemploymentBps.values);
    else drawBars(canvas, YEARS.map(String), SERIES.unemploymentBps.values);
  };
  kind.addEventListener('change', draw);
  draw();
}

// The economy series as a CSV file, built in the browser and
// downloaded through a blob URL — no server round trip.
export function wireCsvDownload() {
  const button = document.getElementById('download-economy');
  if (!button) return;
  button.addEventListener('click', () => {
    const header = 'year,gdp_growth_pct,cpi_pct,unemployment_tpt_pct,poverty_pct';
    const lines = YEARS.map(
      (y, i) => `${y},${SERIES.gdpGrowth.values[i]},${SERIES.cpi.values[i]},${SERIES.unemploymentBps.values[i]},${SERIES.poverty.values[i]}`,
    );
    const csv = [header, ...lines].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'indonesia-economy-2021-2025.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    button.textContent = 'Downloaded — indonesia-economy-2021-2025.csv';
  });
}

// The provinces page: search, region filter and sorting over the
// ten largest provinces, rendered into the table on the page.
export function wireProvinceFinder() {
  const search = document.getElementById('province-search');
  const region = document.getElementById('province-region');
  const sort = document.getElementById('province-sort');
  const body = document.getElementById('province-rows');
  const count = document.getElementById('province-count');
  if (!search || !region || !sort || !body) return;
  const NATIONAL = 283.5;
  const render = () => {
    const needle = search.value.trim().toLowerCase();
    let rows = PROVINCES.filter(
      (p) => (region.value === 'all' || p.region === region.value) && p.name.toLowerCase().includes(needle),
    );
    if (sort.value === 'pop-asc') rows = [...rows].sort((a, b) => a.population - b.population);
    else if (sort.value === 'name') rows = [...rows].sort((a, b) => a.name.localeCompare(b.name));
    else rows = [...rows].sort((a, b) => b.population - a.population);
    body.innerHTML = rows
      .map(
        (p) => `<tr><th scope="row">${p.name}</th><td>${p.capital}</td><td>${p.region}</td><td>${p.population.toFixed(1)}</td><td>${((p.population / NATIONAL) * 100).toFixed(1)}%</td></tr>`,
      )
      .join('');
    if (count) {
      count.textContent =
        rows.length === 0
          ? 'No province matches that search.'
          : `Showing ${rows.length} of the 10 largest provinces.`;
    }
  };
  search.addEventListener('input', render);
  region.addEventListener('change', render);
  sort.addEventListener('change', render);
  render();
}

// The province comparison: two dropdowns and a side-by-side panel.
export function wireProvinceCompare() {
  const first = document.getElementById('compare-a');
  const second = document.getElementById('compare-b');
  const out = document.getElementById('compare-out');
  if (!first || !second || !out) return;
  const NATIONAL = 283.5;
  const card = (p) =>
    `<article class="compare-card"><h3>${p.name}</h3>
    <p class="big">${p.population.toFixed(1)} million</p>
    <p>Capital: ${p.capital} · Region: ${p.region}</p>
    <p>${((p.population / NATIONAL) * 100).toFixed(1)}% of Indonesia</p></article>`;
  const render = () => {
    const a = PROVINCES.find((p) => p.name === first.value);
    const b = PROVINCES.find((p) => p.name === second.value);
    if (!a || !b) return;
    const gap = Math.abs(a.population - b.population).toFixed(1);
    const bigger = a.population >= b.population ? a.name : b.name;
    out.innerHTML = `<div class="compare">${card(a)}${card(b)}</div>
    <p>${bigger} is larger by ${gap} million people.</p>`;
  };
  first.value = 'West Java';
  second.value = 'East Java';
  first.addEventListener('change', render);
  second.addEventListener('change', render);
  render();
}
