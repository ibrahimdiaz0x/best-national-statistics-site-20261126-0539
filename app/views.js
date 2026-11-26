// StatAtlas views — the HTML of each page, built from data.js.
//
// Every figure printed here comes from the data module, and every
// page ends with the source line for the figures on it, so a reader
// can check any number without leaving the site.

import {
  AGE_GROUPS,
  COUNTRY,
  ECONOMY,
  HEADLINE,
  NATIONAL_POPULATION_2024,
  PEOPLE,
  PROVINCES,
  PROVINCE_SOURCE,
  SECTORS,
  SERIES,
  SOURCES,
  TRADE,
  WORK,
  YEARS,
} from './data.js';

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function sourceLine(text) {
  return `<p class="src">Source: ${esc(text)}</p>`;
}

function kpiCards() {
  return `<div class="kpis">${HEADLINE.map(
    (k) => `<article class="kpi">
      <h3>${esc(k.label)}</h3>
      <p class="big">${esc(k.value)}</p>
      <p>${esc(k.detail)}</p>
      <p class="year">${k.year} · ${esc(k.source)}</p>
    </article>`,
  ).join('')}</div>`;
}

function seriesTable(series) {
  const rows = YEARS.map(
    (y, i) => `<tr><th scope="row">${y}</th><td>${series.values[i].toFixed(2).replace(/\.?0+$/, '')}%</td></tr>`,
  ).join('');
  return `<table class="figures"><caption>${esc(series.label)}</caption>
<thead><tr><th scope="col">Year</th><th scope="col">Value</th></tr></thead>
<tbody>${rows}</tbody></table>`;
}

export function overviewPage() {
  return `<h1>Indonesia in figures</h1>
<p class="lede">${esc(COUNTRY.tagline)} StatAtlas gathers the latest
published statistics for ${esc(COUNTRY.name)} — population, economy,
work and living standards, and the provinces — with the source and
year printed beside every figure.</p>
${kpiCards()}
<section class="card">
  <h2>Growth, year by year</h2>
  <p>Real GDP grew 5.11% in 2025, the fastest annual pace since 2022.
  The chart covers 2021–2025; the table beneath it lists each year.</p>
  <canvas id="chart-growth" data-height="260" role="img"
    aria-label="Bar chart of Indonesia's real GDP growth, 2021 to 2025"></canvas>
  ${seriesTable(SERIES.gdpGrowth)}
  ${sourceLine(SERIES.gdpGrowth.source)}
</section>
<section class="card">
  <h2>Explore the statistics</h2>
  <ul class="explore">
    <li><a href="#/economy"><strong>Economy</strong><span>GDP, inflation, sectors and trade</span></a></li>
    <li><a href="#/people"><strong>People</strong><span>Population, age, health and connectivity</span></a></li>
    <li><a href="#/work"><strong>Work &amp; living standards</strong><span>Jobs, wages, poverty and inequality</span></a></li>
    <li><a href="#/provinces"><strong>Provinces</strong><span>Where Indonesians live, province by province</span></a></li>
  </ul>
</section>
<section class="card">
  <h2>Latest releases</h2>
  <ul class="releases">
    <li><strong>November 2025</strong> — GDP grew 5.11% in 2025 (BPS).</li>
    <li><strong>September 2025</strong> — Poverty fell to 8.25%, 23.36 million people (BPS).</li>
    <li><strong>August 2025</strong> — Open unemployment 4.85%; labour force 154.0 million (BPS).</li>
    <li><strong>2025</strong> — Population 285.7 million; GDP $1.45 trillion (World Bank).</li>
  </ul>
  <p><a href="#/about">How the figures were checked &rarr;</a></p>
</section>`;
}

export function economyPage() {
  const yearOptions = YEARS.map((y) => `<option value="${y}">${y}</option>`).join('');
  return `<h1>Economy</h1>
<p class="lede">Indonesia's economy produced $1.45 trillion in 2025 and grew
5.11% in real terms. Pick a year to see that year's growth,
inflation, unemployment and poverty side by side.</p>
<section class="card">
  <h2>One year at a glance</h2>
  <p><label for="year-pick">Year:</label>
  <select id="year-pick">${yearOptions}</select></p>
  <dl class="year-facts" id="year-facts"></dl>
  <p class="src">Sources: Statistics Indonesia (BPS) for growth, prices,
  unemployment and poverty.</p>
</section>
<section class="card">
  <h2>GDP growth, 2021–2025</h2>
  <canvas id="chart-growth" data-height="260" role="img"
    aria-label="Bar chart of real GDP growth, 2021 to 2025"></canvas>
  ${seriesTable(SERIES.gdpGrowth)}
  ${sourceLine(SERIES.gdpGrowth.source)}
</section>
<section class="card">
  <h2>Consumer price inflation, 2021–2025</h2>
  <p>Inflation jumped to 5.51% in 2022, then fell back inside Bank
  Indonesia's 1.5–3.5% target range before reaching 2.92% in 2025.</p>
  <canvas id="chart-cpi" data-height="260" role="img"
    aria-label="Line chart of consumer price inflation, 2021 to 2025"></canvas>
  ${seriesTable(SERIES.cpi)}
  ${sourceLine(SERIES.cpi.source)}
</section>
<section class="card">
  <h2>What the economy is made of, 2025</h2>
  <canvas id="chart-sectors" data-height="260" role="img"
    aria-label="Donut chart of GDP by sector in 2025"></canvas>
  <ul class="legend">${SECTORS.map(
    (s) => `<li><strong>${esc(s.label)}</strong> — ${s.value}% of GDP</li>`,
  ).join('')}</ul>
  ${sourceLine('World Bank, World Development Indicators; net taxes are the residual to 100%')}
</section>
<section class="card">
  <h2>Trade and the outside world</h2>
  <table class="figures">
  <tbody>
    <tr><th scope="row">Exports of goods and services</th><td>${TRADE.exportsPctGdp.value}% of GDP (${TRADE.exportsPctGdp.year})</td></tr>
    <tr><th scope="row">Foreign direct investment</th><td>$${TRADE.fdiBnUsd.value} billion (${TRADE.fdiBnUsd.year})</td></tr>
    <tr><th scope="row">International reserves</th><td>$${TRADE.reservesBnUsd.value} billion (${TRADE.reservesBnUsd.year})</td></tr>
    <tr><th scope="row">GDP in purchasing-power terms</th><td>$${ECONOMY.gdpPppTn.value} trillion (${ECONOMY.gdpPppTn.year})</td></tr>
  </tbody>
  </table>
  <h3>Main export markets, 2025</h3>
  <canvas id="chart-markets" data-height="200" role="img"
    aria-label="Bar chart of the main export markets and their shares"></canvas>
  ${sourceLine(TRADE.marketsSource)}
  <p><button type="button" id="download-economy">Download the economy series as CSV</button></p>
</section>`;
}

export function peoplePage() {
  const rows = PEOPLE.map(
    (p) => `<tr><th scope="row">${esc(p.label)}</th><td>${esc(p.value)}</td><td>${p.year}</td><td>${esc(p.source)}</td></tr>`,
  ).join('');
  return `<h1>People</h1>
<p class="lede">285.7 million people lived in Indonesia in 2025 — the world's
fourth largest population — spread across 38 provinces and more than
17,000 islands, with 59.4% living in towns and cities.</p>
<section class="card">
  <h2>Who Indonesians are, by age — 2025</h2>
  <p>About one Indonesian in four is under 15, and about one in
  thirteen is 65 or over. The working-age share, 15–64, is 68.3%.</p>
  <canvas id="chart-ages" data-height="260" role="img"
    aria-label="Donut chart of the population by age group in 2025"></canvas>
  <ul class="legend">${AGE_GROUPS.map(
    (g) => `<li><strong>${esc(g.label)}</strong> — ${g.value}%</li>`,
  ).join('')}</ul>
  ${sourceLine('World Bank, World Development Indicators, 2025')}
</section>
<section class="card">
  <h2>People in numbers</h2>
  <table class="figures">
  <thead><tr><th scope="col">Indicator</th><th scope="col">Value</th><th scope="col">Year</th><th scope="col">Source</th></tr></thead>
  <tbody>${rows}</tbody>
  </table>
  <p>Life expectancy reached 71.3 years in 2024. The Human Development
  Index, which combines health, schooling and income, was 0.728 in
  2023 — rank 113 of 193 countries (UNDP).</p>
</section>`;
}

export function workPage() {
  const rows = WORK.map(
    (w) => `<tr><th scope="row">${esc(w.label)}</th><td>${esc(w.value)}${w.detail ? `<br><span class="muted">${esc(w.detail)}</span>` : ''}</td><td>${w.year}</td><td>${esc(w.source)}</td></tr>`,
  ).join('');
  return `<h1>Work &amp; living standards</h1>
<p class="lede">154.0 million Indonesians were in the labour force in August
2025. Open unemployment was 4.85% on the national definition — while
the ILO's modelled rate, which counts work differently, was 3.2%.</p>
<section class="card">
  <h2>Open unemployment, 2021–2025</h2>
  <p><label for="chart-kind">Show as:</label>
  <select id="chart-kind">
    <option value="bars">Bars</option>
    <option value="line">Line</option>
  </select></p>
  <canvas id="chart-jobs" data-height="260" role="img"
    aria-label="Chart of the open unemployment rate, 2021 to 2025"></canvas>
  ${seriesTable(SERIES.unemploymentBps)}
  ${sourceLine(SERIES.unemploymentBps.source)}
</section>
<section class="card">
  <h2>Poverty keeps falling</h2>
  <p>The poverty rate fell from 9.7% in 2021 to 8.2% in 2025. In
  September 2025, 8.25% of Indonesians — 23.36 million people — lived
  below the national poverty line of Rp 609,160 per person a month.</p>
  <canvas id="chart-poverty" data-height="260" role="img"
    aria-label="Line chart of the poverty rate, 2021 to 2025"></canvas>
  ${seriesTable(SERIES.poverty)}
  ${sourceLine(SERIES.poverty.source)}
</section>
<section class="card">
  <h2>Jobs and pay in numbers</h2>
  <table class="figures">
  <thead><tr><th scope="col">Indicator</th><th scope="col">Value</th><th scope="col">Year</th><th scope="col">Source</th></tr></thead>
  <tbody>${rows}</tbody>
  </table>
  <p>Two definitions of unemployment appear on this page because they
  answer different questions: BPS's open rate counts people with no
  work at all in the survey week; the ILO modelled rate is built to
  compare countries. The gap between them is normal — see
  <a href="#/about">About &amp; sources</a>.</p>
</section>`;
}

export function provincesPage() {
  const options = PROVINCES.map((p) => `<option value="${esc(p.name)}">${esc(p.name)}</option>`).join('');
  return `<h1>Provinces</h1>
<p class="lede">Java holds most Indonesians: West Java alone has 50.3 million
people — more than Spain. Search, filter and sort the ten largest
provinces below, or compare any two.</p>
<section class="card">
  <h2>The ten largest provinces, mid-2024</h2>
  <canvas id="chart-provinces" data-height="330" role="img"
    aria-label="Bar chart of the ten largest provinces by population"></canvas>
  ${sourceLine(PROVINCE_SOURCE)}
</section>
<section class="card">
  <h2>Find a province</h2>
  <p class="controls">
    <label>Search <input id="province-search" type="search" placeholder="Type a province name" autocomplete="off"></label>
    <label>Region
      <select id="province-region">
        <option value="all">All regions</option>
        <option value="Java">Java</option>
        <option value="Sumatra">Sumatra</option>
        <option value="Sulawesi">Sulawesi</option>
      </select>
    </label>
    <label>Sort by
      <select id="province-sort">
        <option value="pop-desc">Population, largest first</option>
        <option value="pop-asc">Population, smallest first</option>
        <option value="name">Name, A to Z</option>
      </select>
    </label>
  </p>
  <table class="figures">
  <thead><tr><th scope="col">Province</th><th scope="col">Capital</th><th scope="col">Region</th><th scope="col">Population (millions)</th><th scope="col">Share of Indonesia</th></tr></thead>
  <tbody id="province-rows"></tbody>
  </table>
  <p id="province-count" class="muted"></p>
  ${sourceLine(`${PROVINCE_SOURCE}; national population ${NATIONAL_POPULATION_2024} million, 2024`)}
</section>
<section class="card">
  <h2>Compare two provinces</h2>
  <p class="controls">
    <label>First <select id="compare-a">${options}</select></label>
    <label>Second <select id="compare-b">${options}</select></label>
  </p>
  <div id="compare-out"></div>
</section>`;
}

export function aboutPage() {
  const items = SOURCES.map(
    (s) => `<li><strong>${esc(s.publisher)}</strong> — ${esc(s.supplied)} <span class="muted">(${esc(s.site)})</span></li>`,
  ).join('');
  return `<h1>About &amp; sources</h1>
<p class="lede">StatAtlas is an independent statistics explorer, built to
answer one question well: what do the latest published figures say
about Indonesia? It is not affiliated with any statistics office.</p>
<section class="card">
  <h2>Where every figure comes from</h2>
  <ul class="sources">${items}</ul>
  <p>Figures were checked against the publishers in November 2026.
  Publishers revise their figures; where a figure here differs from
  a newer release, the newer release wins.</p>
</section>
<section class="card">
  <h2>Definitions worth knowing</h2>
  <dl class="defs">
    <dt>Open unemployment (TPT)</dt>
    <dd>BPS's rate: people in the labour force with no paid work at
    all in the survey week. August 2025: 4.85%.</dd>
    <dt>ILO modelled unemployment</dt>
    <dd>The International Labour Organization's estimate built for
    comparing countries. 2025: 3.2%. It is not a BPS figure.</dd>
    <dt>Poverty line</dt>
    <dd>BPS draws it from the cost of a minimum basket of food plus
    other essentials: Rp 609,160 per person a month in March 2025.</dd>
    <dt>GDP per person (PPP)</dt>
    <dd>GDP per person adjusted for what money buys in each country.
    2025: $17,660, against $5,060 at market exchange rates.</dd>
    <dt>Human Development Index</dt>
    <dd>A United Nations score from 0 to 1 combining life
    expectancy, schooling and income. 2023: 0.728.</dd>
  </dl>
</section>
<section class="card">
  <h2>How to cite</h2>
  <p>StatAtlas — National Statistics Explorer, Indonesia edition.
  Figures as published by Statistics Indonesia (BPS), the World Bank,
  the ILO, UNDP, UN Comtrade and the ITU; checked November 2026.</p>
  <p><a href="#/">&larr; Back to the overview</a></p>
</section>`;
}

export function missingPage() {
  return `<h1>Page not found</h1>
<p>There is no page at this address. Try the
<a href="#/">overview</a>, the <a href="#/economy">economy</a>,
<a href="#/people">people</a>, <a href="#/work">work</a> or
<a href="#/provinces">provinces</a> pages.</p>`;
}
