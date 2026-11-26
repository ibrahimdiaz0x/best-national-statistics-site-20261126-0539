// StatAtlas data — Indonesia in figures.
//
// Every number below was checked against a published source in
// November 2026 and carries its year and publisher in the `source`
// field next to it. Nothing here is estimated by this site: where a
// figure is a residual or a share computed from two published
// figures, the note says so. See the About page (#/about) for the
// full source list and the definitions behind each indicator.

export const COUNTRY = {
  name: 'Indonesia',
  tagline: 'The world’s fourth most populous country, in figures.',
  capital: 'Jakarta',
  provincesCount: 38,
  updated: 'November 2026',
};

export const YEARS = [2021, 2022, 2023, 2024, 2025];

// Annual series, 2021–2025. Sources: Statistics Indonesia (BPS)
// for growth, consumer prices, open unemployment and poverty;
// World Bank, World Development Indicators, for the rest.
export const SERIES = {
  gdpGrowth: {
    label: 'GDP growth, % per year',
    unit: '%',
    values: [3.69, 5.31, 5.05, 5.03, 5.11],
    source: 'Statistics Indonesia (BPS), via Indonesia Investments',
    note: 'Real GDP, annual change.',
  },
  cpi: {
    label: 'Consumer price inflation, % per year',
    unit: '%',
    values: [1.87, 5.51, 2.61, 1.57, 2.92],
    source: 'Statistics Indonesia (BPS) / Bank Indonesia',
    note: 'Consumer price index, annual change.',
  },
  unemploymentBps: {
    label: 'Open unemployment rate (TPT), % of labour force',
    unit: '%',
    values: [6.5, 5.9, 5.3, 4.9, 4.8],
    source: 'Statistics Indonesia (BPS), Sakernas',
    note: 'August survey round each year; 2025: 4.85% (7.46 million people).',
  },
  poverty: {
    label: 'Poverty rate, % of population',
    unit: '%',
    values: [9.7, 9.6, 9.4, 8.6, 8.2],
    source: 'Statistics Indonesia (BPS)',
    note: 'National poverty line; September 2025: 8.25% (23.36 million people).',
  },
};

// Headline figures for the overview page.
export const HEADLINE = [
  {
    key: 'population',
    label: 'Population',
    value: '285.7m',
    detail: '4th most populous country in the world',
    year: 2025,
    source: 'World Bank, World Development Indicators',
  },
  {
    key: 'gdp',
    label: 'GDP',
    value: '$1.45tn',
    detail: '17th largest economy in the world',
    year: 2025,
    source: 'World Bank, World Development Indicators',
  },
  {
    key: 'gdpPc',
    label: 'GDP per person',
    value: '$5,060',
    detail: '$17,660 adjusted for purchasing power',
    year: 2025,
    source: 'World Bank, World Development Indicators',
  },
  {
    key: 'growth',
    label: 'GDP growth',
    value: '5.11%',
    detail: 'Fastest annual pace since 2022',
    year: 2025,
    source: 'Statistics Indonesia (BPS)',
  },
  {
    key: 'unemployment',
    label: 'Open unemployment',
    value: '4.85%',
    detail: 'BPS open unemployment rate (TPT)',
    year: 2025,
    source: 'Statistics Indonesia (BPS), August 2025',
  },
  {
    key: 'poverty',
    label: 'Poverty rate',
    value: '8.25%',
    detail: 'Lowest in two decades',
    year: 2025,
    source: 'Statistics Indonesia (BPS), September 2025',
  },
];

// Economy: levels behind the yearly series.
export const ECONOMY = {
  gdpUsdBn: [
    { year: 2024, value: 1396.3 },
    { year: 2025, value: 1445.6 },
  ],
  gdpPerCapitaUsd: [
    { year: 2024, value: 4925 },
    { year: 2025, value: 5060 },
  ],
  gdpPerCapitaPpp: [
    { year: 2024, value: 16448 },
    { year: 2025, value: 17660 },
  ],
  gdpPppTn: { year: 2025, value: 5.05 },
  source: 'World Bank, World Development Indicators',
};

// What the economy is made of, 2025, % of GDP. The last slice is
// the residual that brings the three published sector shares to 100.
export const SECTORS = [
  { label: 'Services', value: 44 },
  { label: 'Industry', value: 39 },
  { label: 'Agriculture', value: 13 },
  { label: 'Net taxes on products (residual)', value: 4 },
];

// Trade and external position.
export const TRADE = {
  exportsPctGdp: { value: 22.8, year: 2025 },
  fdiBnUsd: { value: 24.2, year: 2024 },
  reservesBnUsd: { value: 156.5, year: 2025 },
  markets: [
    { country: 'China', share: 24 },
    { country: 'United States', share: 11 },
    { country: 'India', share: 7 },
    { country: 'Japan', share: 6 },
    { country: 'Singapore', share: 5 },
  ],
  marketsSource: 'UN Comtrade, goods exports 2025, shares of total by value',
  source: 'World Bank, World Development Indicators; UN Comtrade',
};

// People: demography, health, education and connectivity.
export const PEOPLE = [
  { label: 'Life expectancy at birth', value: '71.3 years', year: 2024, source: 'World Bank' },
  { label: 'Human Development Index', value: '0.728', detail: 'Rank 113 of 193', year: 2023, source: 'UNDP Human Development Report 2025' },
  { label: 'Urban population', value: '59.4%', year: 2025, source: 'World Bank' },
  { label: 'Population aged 0–14', value: '24.2%', year: 2025, source: 'World Bank' },
  { label: 'Population aged 65 and over', value: '7.5%', year: 2025, source: 'World Bank' },
  { label: 'Population growth', value: '0.8% a year', year: 2025, source: 'World Bank' },
  { label: 'Population density', value: '150 per km²', year: 2024, source: 'World Bank' },
  { label: 'Fertility rate', value: '2.1 children per woman', year: 2023, source: 'World Bank' },
  { label: 'Adult literacy (age 15+)', value: '96%', year: 2020, source: 'World Bank' },
  { label: 'Internet users', value: '72.8% of people', year: 2024, source: 'ITU, via World Bank' },
  { label: 'Mobile subscriptions', value: '122.5 per 100 people', year: 2024, source: 'ITU, via World Bank' },
  { label: 'Access to electricity', value: '99.9% of people', year: 2024, source: 'World Bank' },
];

// Age structure, 2025. The middle band is 100 minus the two
// published bands, so the three shares add to exactly 100.
export const AGE_GROUPS = [
  { label: 'Aged 0–14', value: 24.2 },
  { label: 'Aged 15–64', value: 68.3 },
  { label: 'Aged 65 and over', value: 7.5 },
];

// Work and living standards, August–September 2025 unless stated.
export const WORK = [
  { label: 'Labour force', value: '154.0 million people', year: 2025, source: 'BPS, Sakernas August 2025' },
  { label: 'Employed', value: '146.5 million people', year: 2025, source: 'BPS, Sakernas August 2025' },
  { label: 'Unemployed', value: '7.46 million people', year: 2025, source: 'BPS, Sakernas August 2025' },
  { label: 'Open unemployment (TPT)', value: '4.85%', year: 2025, source: 'BPS, Sakernas August 2025' },
  { label: 'Unemployment, ILO modelled', value: '3.2%', year: 2025, source: 'ILO, via World Bank' },
  { label: 'Youth unemployment (15–24)', value: '16.9%', year: 2025, source: 'BPS, Sakernas August 2025' },
  { label: 'Underemployed', value: '7.91% of workers', detail: '11.6 million people working under 35 hours a week and wanting more', year: 2025, source: 'BPS, Sakernas August 2025' },
  { label: 'Average monthly wage', value: 'Rp 3.33 million', year: 2025, source: 'BPS, Sakernas August 2025' },
  { label: 'Gini index', value: '34.4', year: 2025, source: 'World Bank' },
  { label: 'Poverty line', value: 'Rp 609,160 per person a month', detail: 'About Rp 20,305 a day', year: 2025, source: 'BPS, March 2025' },
];

// The ten most populous provinces, mid-2024 estimates, millions.
export const PROVINCES = [
  { name: 'West Java', capital: 'Bandung', region: 'Java', population: 50.3 },
  { name: 'East Java', capital: 'Surabaya', region: 'Java', population: 41.8 },
  { name: 'Central Java', capital: 'Semarang', region: 'Java', population: 37.9 },
  { name: 'North Sumatra', capital: 'Medan', region: 'Sumatra', population: 15.6 },
  { name: 'Banten', capital: 'Serang', region: 'Java', population: 11.8 },
  { name: 'Jakarta', capital: 'Jakarta', region: 'Java', population: 10.7 },
  { name: 'South Sulawesi', capital: 'Makassar', region: 'Sulawesi', population: 9.5 },
  { name: 'Lampung', capital: 'Bandar Lampung', region: 'Sumatra', population: 9.4 },
  { name: 'South Sumatra', capital: 'Palembang', region: 'Sumatra', population: 8.8 },
  { name: 'Riau', capital: 'Pekanbaru', region: 'Sumatra', population: 6.7 },
];

export const PROVINCE_SOURCE = 'Statistics Indonesia (BPS), mid-2024 estimates';
export const NATIONAL_POPULATION_2024 = 283.5;

// Sources page: publishers and what each supplied.
export const SOURCES = [
  { publisher: 'Statistics Indonesia (BPS)', supplied: 'GDP growth, consumer prices, open unemployment (TPT), poverty rate and line, labour force, wages, province populations', site: 'bps.go.id' },
  { publisher: 'World Bank — World Development Indicators', supplied: 'Population, GDP and GDP per person (nominal and PPP), life expectancy, urban share, age structure, Gini index, trade, reserves, internet and electricity access', site: 'data.worldbank.org' },
  { publisher: 'International Labour Organization (ILO)', supplied: 'Modelled unemployment estimate, via the World Bank', site: 'ilo.org' },
  { publisher: 'UNDP — Human Development Report 2025', supplied: 'Human Development Index 2023', site: 'hdr.undp.org' },
  { publisher: 'UN Comtrade', supplied: 'Main export markets and their shares, 2025', site: 'comtradeplus.un.org' },
  { publisher: 'International Telecommunication Union (ITU)', supplied: 'Internet users and mobile subscriptions, via the World Bank', site: 'itu.int' },
];
