// StatAtlas router — hash routes, one page per route.
//
//   #/            Overview: headline figures and growth
//   #/economy     GDP, inflation, sectors, trade
//   #/people      Population, age, health, connectivity
//   #/work        Jobs, wages, poverty, inequality
//   #/provinces   The largest provinces, searchable
//   #/about       Sources and definitions
//
// Rendering is synchronous: the page's HTML goes in, its charts
// are drawn, its controls are wired, and only then is the page
// marked ready (window.__shotReady), so a screenshot taken after
// that flag is a finished page.

import { drawBars, drawDonut, drawHBars, drawLine } from './charts.js';
import {
  wireChartKind,
  wireCsvDownload,
  wireProvinceCompare,
  wireProvinceFinder,
  wireYearPicker,
} from './controls.js';
import { AGE_GROUPS, PROVINCES, SECTORS, SERIES, TRADE, YEARS } from './data.js';
import {
  aboutPage,
  economyPage,
  missingPage,
  overviewPage,
  peoplePage,
  provincesPage,
  workPage,
} from './views.js';

const app = document.getElementById('app');
const yearLabels = YEARS.map(String);

const PAGES = {
  '': { title: 'StatAtlas — Indonesia in figures', view: overviewPage },
  economy: { title: 'Economy | StatAtlas', view: economyPage },
  people: { title: 'People | StatAtlas', view: peoplePage },
  work: { title: 'Work & living standards | StatAtlas', view: workPage },
  provinces: { title: 'Provinces | StatAtlas', view: provincesPage },
  about: { title: 'About & sources | StatAtlas', view: aboutPage },
};

function drawFor(route) {
  const byId = (id) => document.getElementById(id);
  if (route === '') {
    const canvas = byId('chart-growth');
    if (canvas) drawBars(canvas, yearLabels, SERIES.gdpGrowth.values);
  }
  if (route === 'economy') {
    const growth = byId('chart-growth');
    if (growth) drawBars(growth, yearLabels, SERIES.gdpGrowth.values, { highlight: 4 });
    const cpi = byId('chart-cpi');
    if (cpi) drawLine(cpi, yearLabels, SERIES.cpi.values);
    const sectors = byId('chart-sectors');
    if (sectors) drawDonut(sectors, SECTORS);
    const markets = byId('chart-markets');
    if (markets) {
      drawHBars(
        markets,
        TRADE.markets.map((m) => ({ label: m.country, value: m.share })),
      );
    }
  }
  if (route === 'people') {
    const ages = byId('chart-ages');
    if (ages) drawDonut(ages, AGE_GROUPS);
  }
  if (route === 'work') {
    const poverty = byId('chart-poverty');
    if (poverty) drawLine(poverty, yearLabels, SERIES.poverty.values);
  }
  if (route === 'provinces') {
    const provinces = byId('chart-provinces');
    if (provinces) {
      drawHBars(
        provinces,
        PROVINCES.map((p) => ({ label: p.name, value: p.population })),
      );
    }
  }
}

function wireFor(route) {
  if (route === 'economy') {
    wireYearPicker();
    wireCsvDownload();
  }
  if (route === 'work') wireChartKind();
  if (route === 'provinces') {
    wireProvinceFinder();
    wireProvinceCompare();
  }
}

export function render() {
  window.__shotReady = false;
  const route = location.hash.replace(/^#\/?/, '').split('/')[0];
  const page = PAGES[route];
  document.title = page ? page.title : 'Page not found | StatAtlas';
  app.innerHTML = page ? page.view() : missingPage();
  const links = document.querySelectorAll('header nav a');
  links.forEach((link) => {
    const target = link.getAttribute('href').replace(/^#\/?/, '').split('/')[0];
    if (target === route) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  drawFor(route);
  wireFor(route);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}
