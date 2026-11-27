// StatNusa data: Indonesia's headline statistics, 2020-2024.
// Every series names its source. Values are rounded official estimates:
// population and labour figures from BPS (Statistics Indonesia), GDP in US
// dollars from the World Bank, sector shares from BPS national accounts.

export const YEARS = [2020, 2021, 2022, 2023, 2024];

// Headline indicators by year. pop = million people; gdp = USD billion;
// gdpPc = USD per person; growth = real GDP growth, %; cpi = December
// year-on-year consumer-price inflation, %; unemp = open unemployment,
// August, %; poverty = share of people below the poverty line, September, %;
// hdi = Human Development Index, BPS.
export const HEADLINE = {
  2020: { pop: 270.20, gdp: 1059, gdpPc: 3932, growth: -2.07, cpi: 1.68, unemp: 7.07, poverty: 9.78, hdi: 71.94 },
  2021: { pop: 272.25, gdp: 1186, gdpPc: 4334, growth: 3.70, cpi: 1.87, unemp: 6.49, poverty: 9.71, hdi: 72.29 },
  2022: { pop: 275.77, gdp: 1319, gdpPc: 4788, growth: 5.31, cpi: 5.51, unemp: 5.86, poverty: 9.57, hdi: 73.37 },
  2023: { pop: 278.69, gdp: 1371, gdpPc: 4919, growth: 5.05, cpi: 2.61, unemp: 5.32, poverty: 9.36, hdi: 74.39 },
  2024: { pop: 281.60, gdp: 1396, gdpPc: 4960, growth: 5.03, cpi: 1.57, unemp: 4.76, poverty: 8.57, hdi: 75.02 },
};

export const SOURCES = {
  pop: "BPS, mid-year population estimate",
  gdp: "World Bank, World Development Indicators",
  growth: "BPS, national accounts",
  cpi: "BPS, consumer price index (December yoy)",
  unemp: "BPS, labour force survey (August)",
  poverty: "BPS, poverty statistics (September)",
  hdi: "BPS, Human Development Index",
};

// GDP by sector, share of GDP in 2024, %. Shares rounded; they sum to 100.
export const SECTORS_2024 = [
  { name: "Manufacturing", share: 18.7 },
  { name: "Wholesale & retail trade", share: 12.9 },
  { name: "Agriculture, forestry & fishing", share: 12.5 },
  { name: "Construction", share: 9.9 },
  { name: "Mining & quarrying", share: 9.4 },
  { name: "Transport & warehousing", share: 5.4 },
  { name: "Information & communication", share: 4.3 },
  { name: "Financial services", share: 4.2 },
  { name: "Real estate", share: 2.7 },
  { name: "Other services", share: 20.0 },
];

// Trade in goods, 2024, USD billion, BPS.
export const TRADE_2024 = { exports: 264.7, imports: 233.7, surplus: 31.0 };

// Age structure, 2024, share of population, %, BPS (rounded).
export const AGE_2024 = [
  { name: "Children, 0–14 years", share: 24.5 },
  { name: "Working age, 15–64 years", share: 68.9 },
  { name: "Older people, 65+ years", share: 6.6 },
];

// Twelve largest provinces, 2024. Population in millions (BPS mid-year
// estimate); area in square kilometres (BPS). Density is computed.
export const PROVINCES = [
  { name: "West Java", pop: 50.35, area: 35378 },
  { name: "East Java", pop: 41.81, area: 47803 },
  { name: "Central Java", pop: 37.89, area: 32801 },
  { name: "North Sumatra", pop: 15.59, area: 72981 },
  { name: "Banten", pop: 12.43, area: 9663 },
  { name: "Jakarta", pop: 10.68, area: 664 },
  { name: "South Sulawesi", pop: 9.30, area: 46717 },
  { name: "Lampung", pop: 9.22, area: 34624 },
  { name: "South Sumatra", pop: 8.84, area: 91592 },
  { name: "Riau", pop: 6.86, area: 87024 },
  { name: "Bali", pop: 4.34, area: 5780 },
  { name: "Yogyakarta", pop: 3.76, area: 3133 },
];

export const PROVINCE_NOTE =
  "The twelve largest of Indonesia's 38 provinces, holding about 205 million people — " +
  "roughly three in four Indonesians. Population: BPS mid-year estimate, 2024. " +
  "Density is people per square kilometre, computed from the population and area shown.";

// Labour market, August 2024, BPS.
export const LABOUR_2024 = {
  labourForce: 152.1,
  employed: 144.9,
  unemployed: 7.2,
  note: "Labour force 152.1 million people; 144.9 million employed and 7.2 million " +
    "unemployed. About six in ten workers are in informal work.",
};

// What each dataset is, where it comes from and what it covers.
export const DATASETS = [
  { dataset: "Population by year", source: "BPS", year: "2020–2024", coverage: "National, mid-year estimates" },
  { dataset: "GDP and GDP per capita", source: "World Bank", year: "2020–2024", coverage: "National, current US dollars" },
  { dataset: "GDP growth", source: "BPS", year: "2020–2024", coverage: "National, real, year on year" },
  { dataset: "Consumer-price inflation", source: "BPS", year: "2020–2024", coverage: "National, December year on year" },
  { dataset: "Unemployment", source: "BPS", year: "2020–2024", coverage: "National, August labour force survey" },
  { dataset: "Poverty rate", source: "BPS", year: "2020–2024", coverage: "National, September" },
  { dataset: "Human Development Index", source: "BPS", year: "2020–2024", coverage: "National index, 0–100" },
  { dataset: "GDP by sector", source: "BPS", year: "2024", coverage: "National, shares of GDP" },
  { dataset: "Trade in goods", source: "BPS", year: "2024", coverage: "Exports and imports, US dollars" },
  { dataset: "Population by province", source: "BPS", year: "2024", coverage: "Twelve largest provinces" },
  { dataset: "Age structure", source: "BPS", year: "2024", coverage: "National, shares of population" },
  { dataset: "Labour force", source: "BPS", year: "2024", coverage: "National, August" },
];

export function fmt(n, digits = 2) {
  return Number(n).toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}
export function fmtInt(n) {
  return Number(n).toLocaleString("en-US", { maximumFractionDigits: 0 });
}
export function density(p) {
  return Math.round((p.pop * 1000000) / p.area);
}
export function provinceShare(p) {
  return (p.pop / HEADLINE[2024].pop) * 100;
}
