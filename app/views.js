// Page renderers: each returns the HTML for one section of the site.
// All figures come from data.js and carry their source and year beside them.

import {
  YEARS, HEADLINE, SOURCES, SECTORS_2024, TRADE_2024, AGE_2024,
  PROVINCES, PROVINCE_NOTE, LABOUR_2024, DATASETS,
  fmt, fmtInt, density, provinceShare,
} from "./data.js";
import { barChart, lineChart } from "./charts.js";

const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

function yearPicker(year) {
  return `<div class="toolbar"><label for="year">Year</label>
    <select id="year" data-control="year">${YEARS.map((y) =>
      `<option value="${y}"${y === year ? " selected" : ""}>${y}</option>`).join("")}</select>
    <span class="muted">Change the year and every figure and chart on this page updates.</span></div>`;
}

function kpi(label, value, note) {
  return `<div class="kpi"><span>${label}</span><b>${value}</b><small>${note}</small></div>`;
}

function sourceLine(text) {
  return `<p class="source">Source: ${text}.</p>`;
}

export function overview(year) {
  const h = HEADLINE[year];
  const gdpPoints = YEARS.map((y) => ({
    label: String(y), value: HEADLINE[y].gdp, text: `$${fmtInt(HEADLINE[y].gdp)}bn`,
  }));
  const top = [...PROVINCES].slice(0, 5);
  return `
<p class="kicker">National statistics portal · Indonesia</p>
<h1>Indonesia in numbers</h1>
<p class="lede">One place for the figures people look up about Indonesia: how many people
live here, how the economy is doing, what prices did, who is working, and how the
provinces compare — each figure with its source and year.</p>
${yearPicker(year)}
<div class="kpis">
  ${kpi("Population", `${fmt(h.pop)} million`, `${SOURCES.pop}, ${year}`)}
  ${kpi("GDP", `$${fmtInt(h.gdp)} billion`, `${SOURCES.gdp}, ${year}`)}
  ${kpi("GDP per person", `$${fmtInt(h.gdpPc)}`, `${SOURCES.gdp}, ${year}`)}
  ${kpi("Economic growth", `${fmt(h.growth)}%`, `${SOURCES.growth}, ${year}`)}
  ${kpi("Inflation (December)", `${fmt(h.cpi)}%`, `${SOURCES.cpi}, ${year}`)}
  ${kpi("Unemployment", `${fmt(h.unemp)}%`, `${SOURCES.unemp}, ${year}`)}
</div>
<div class="grid2">
  <section class="card">
    <h3>GDP, 2020–${year}</h3>
    <p class="muted">Gross domestic product in current US dollars.</p>
    ${lineChart(gdpPoints, { label: "GDP in US dollars, 2020 to " + year, format: (v) => "$" + Math.round(v) + "bn" })}
    ${sourceLine(SOURCES.gdp + ", 2020–" + year)}
    <p><a href="#/economy">Explore the economy →</a></p>
  </section>
  <section class="card">
    <h3>What the economy is made of, ${year}</h3>
    <p class="muted">Share of GDP by sector, ${year}.</p>
    ${barChart(SECTORS_2024.slice(0, 6).map((s) => ({
      label: s.name, value: s.share, text: fmt(s.share, 1) + "%",
    })), { label: "Largest sectors by share of GDP", unit: "Share of GDP, %", labelWidth: 200 })}
    ${sourceLine("BPS national accounts, " + year + "; shares rounded")}
    <p><a href="#/economy">All ten sectors →</a></p>
  </section>
</div>
<h2>Three things to know</h2>
<div class="findings">
  <div class="finding"><b>${fmt(HEADLINE[2024].pop)}m people</b>Indonesia is the world's fourth most populous country. About 56% live on Java, an island smaller than Great Britain.</div>
  <div class="finding"><b>${fmt(HEADLINE[2024].growth)}% growth</b>The economy grew ${fmt(HEADLINE[2024].growth)}% in ${2024}, the fourth straight year above 5% after the 2020 contraction.</div>
  <div class="finding"><b>${fmt(HEADLINE[2024].poverty)}% in poverty</b>The poverty rate fell below 9% for the first time, down from 9.78% in 2020.</div>
</div>
<h2>Largest provinces</h2>
<div class="table-wrap"><table>
  <thead><tr><th>Province</th><th class="num">Population (million)</th><th class="num">Share of Indonesia</th></tr></thead>
  <tbody>${top.map((p) => `<tr><td>${esc(p.name)}</td><td class="num">${fmt(p.pop)}</td><td class="num">${fmt(provinceShare(p), 1)}%</td></tr>`).join("")}</tbody>
</table></div>
${sourceLine("BPS mid-year estimates, 2024")}
<p><a href="#/population">See all twelve largest provinces →</a></p>
<h2>Latest releases</h2>
<ul class="tight">
  <li><strong>National accounts, ${2024}:</strong> GDP grew ${fmt(HEADLINE[2024].growth)}% — BPS.</li>
  <li><strong>Labour force, August ${2024}:</strong> unemployment ${fmt(HEADLINE[2024].unemp)}% — BPS.</li>
  <li><strong>Poverty, September ${2024}:</strong> ${fmt(HEADLINE[2024].poverty)}% of people below the line — BPS.</li>
  <li><strong>Population, ${2024}:</strong> ${fmt(HEADLINE[2024].pop)} million people — BPS.</li>
</ul>`;
}

export function population(year, state) {
  const q = (state.q || "").toLowerCase();
  let rows = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q));
  const sort = state.sort || "pop";
  rows = [...rows].sort((a, b) =>
    sort === "name" ? a.name.localeCompare(b.name)
    : sort === "density" ? density(b) - density(a)
    : b.pop - a.pop);
  return `
<p class="kicker">Population</p>
<h1>Who lives where</h1>
<p class="lede">Indonesia had ${fmt(HEADLINE[2024].pop)} million people in 2024 (BPS).
Java holds more than half of them, on about 7% of the land. Use the search and
sorting below to explore the twelve largest provinces.</p>
<div class="grid2">
  <section class="card">
    <h3>Age structure, 2024</h3>
    ${barChart(AGE_2024.map((a) => ({ label: a.name, value: a.share, text: fmt(a.share, 1) + "%" })),
      { label: "Age structure of the population", unit: "Share of population, %", labelWidth: 210 })}
    ${sourceLine("BPS, 2024; shares rounded")}
    <p>Nearly seven in ten Indonesians are of working age (15–64). That is the
    demographic dividend: a large workforce, if jobs keep up.</p>
  </section>
  <section class="card">
    <h3>Population, 2020–2024</h3>
    ${lineChart(YEARS.map((y) => ({ label: String(y), value: HEADLINE[y].pop, text: fmt(HEADLINE[y].pop, 1) + "m" })),
      { label: "Population in millions, 2020 to 2024", format: (v) => v.toFixed(0) + "m" })}
    ${sourceLine(SOURCES.pop + ", 2020–2024")}
    <p>Population growth has slowed to about 1% a year: 270.2 million in 2020,
    ${fmt(HEADLINE[2024].pop)} million in 2024.</p>
  </section>
</div>
<h2>Twelve largest provinces, 2024</h2>
<div class="toolbar">
  <label for="q">Search provinces</label>
  <input type="search" id="q" data-control="q" value="${esc(state.q || "")}" placeholder="e.g. Java">
  <button data-control="sort" data-sort="pop" aria-pressed="${sort === "pop"}">By population</button>
  <button data-control="sort" data-sort="name" aria-pressed="${sort === "name"}">By name</button>
  <button data-control="sort" data-sort="density" aria-pressed="${sort === "density"}">By density</button>
</div>
<div class="table-wrap"><table>
  <thead><tr><th>Province</th><th class="num">Population (million)</th><th class="num">Area (km²)</th><th class="num">Density (per km²)</th><th class="num">Share</th></tr></thead>
  <tbody>${rows.map((p) => `<tr><td>${esc(p.name)}</td><td class="num">${fmt(p.pop)}</td><td class="num">${fmtInt(p.area)}</td><td class="num">${fmtInt(density(p))}</td><td class="num">${fmt(provinceShare(p), 1)}%</td></tr>`).join("") ||
    `<tr><td colspan="5">No province matches “${esc(state.q || "")}”. Try a different search.</td></tr>`}</tbody>
</table></div>
<p class="source">${PROVINCE_NOTE}</p>
<div class="note"><strong>Jakarta is the outlier:</strong> ${fmtInt(density(PROVINCES[5]))} people per
square kilometre — more than ten times the next densest large province. That is why
traffic, housing and flooding dominate the capital's statistics.</div>`;
}

export function economy(year, state) {
  const chartType = state.chart || "line";
  const gdpPoints = YEARS.map((y) => ({ label: String(y), value: HEADLINE[y].gdp, text: `$${fmtInt(HEADLINE[y].gdp)}bn` }));
  const growthPoints = YEARS.map((y) => ({ label: String(y), value: HEADLINE[y].growth, text: fmt(HEADLINE[y].growth, 1) + "%" }));
  const chart = chartType === "bar"
    ? barChart(growthPoints.map((p) => ({ label: p.label, value: Math.max(p.value, 0), text: p.text, color: p.value < 0 ? "#b3402e" : "#0e6b5c" })),
      { label: "Real GDP growth by year", unit: "Real GDP growth, %", labelWidth: 60 })
    : lineChart(gdpPoints, { label: "GDP in US dollars, 2020 to 2024", format: (v) => "$" + Math.round(v) + "bn" });
  return `
<p class="kicker">Economy</p>
<h1>How the economy is doing</h1>
<p class="lede">GDP was $${fmtInt(HEADLINE[year].gdp)} billion in ${year} — about $${fmtInt(HEADLINE[year].gdpPc)}
per person (World Bank). Growth was ${fmt(HEADLINE[year].growth)}% in ${year} (BPS).</p>
${yearPicker(year)}
<div class="kpis">
  ${kpi("GDP", `$${fmtInt(HEADLINE[year].gdp)} billion`, `${SOURCES.gdp}, ${year}`)}
  ${kpi("GDP per person", `$${fmtInt(HEADLINE[year].gdpPc)}`, `${SOURCES.gdp}, ${year}`)}
  ${kpi("Growth", `${fmt(HEADLINE[year].growth)}%`, `${SOURCES.growth}, ${year}`)}
</div>
<section class="card">
  <h3>${chartType === "bar" ? "Growth by year" : "GDP by year"}</h3>
  <div class="toolbar">
    <button data-control="chart" data-chart="line" aria-pressed="${chartType === "line"}">GDP level</button>
    <button data-control="chart" data-chart="bar" aria-pressed="${chartType === "bar"}">Growth rate</button>
    <span class="muted">Switch between the size of the economy and how fast it grew.</span>
  </div>
  ${chart}
  ${sourceLine(chartType === "bar" ? SOURCES.growth + ", 2020–2024" : SOURCES.gdp + ", 2020–2024")}
  <p>The 2020 bar is the pandemic contraction (−2.07%). Every year since has grown
  above 5% except 2021, when growth was 3.70%.</p>
</section>
<h2>What the economy is made of, 2024</h2>
${barChart(SECTORS_2024.map((s) => ({ label: s.name, value: s.share, text: fmt(s.share, 1) + "%" })),
  { label: "Sectors by share of GDP", unit: "Share of GDP, %", labelWidth: 230 })}
${sourceLine("BPS national accounts, 2024; shares rounded, summing to 100%")}
<p>Manufacturing is the largest single sector at 18.7% of GDP, ahead of trade (12.9%)
and agriculture (12.5%). Services together — trade, transport, finance, information
and the rest — are more than half of the economy.</p>
<h2>Trade in goods, 2024</h2>
<div class="kpis">
  ${kpi("Exports", `$${fmt(TRADE_2024.exports, 1)} billion`, "BPS, 2024")}
  ${kpi("Imports", `$${fmt(TRADE_2024.imports, 1)} billion`, "BPS, 2024")}
  ${kpi("Trade surplus", `$${fmt(TRADE_2024.surplus, 1)} billion`, "BPS, 2024")}
</div>
<p>Indonesia has run a goods trade surplus every year since 2020, led by coal, palm oil
and nickel products. The surplus was $${fmt(TRADE_2024.surplus, 1)} billion in 2024 (BPS).</p>`;
}

export function prices(year) {
  const h = HEADLINE[year];
  return `
<p class="kicker">Prices</p>
<h1>What prices did</h1>
<p class="lede">Consumer prices rose ${fmt(h.cpi)}% in the year to December ${year} (BPS).
That is the December year-on-year rate — the number the central bank watches.</p>
${yearPicker(year)}
<div class="kpis">
  ${kpi("Inflation, December", `${fmt(h.cpi)}%`, `${SOURCES.cpi}, ${year}`)}
  ${kpi("Inflation, 2022 peak", "5.51%", "BPS, December 2022 — the recent high")}
  ${kpi("Target band", "1.5–3.5%", "Bank Indonesia target, 2024")}
</div>
<section class="card">
  <h3>Inflation, December year on year, 2020–2024</h3>
  ${lineChart(YEARS.map((y) => ({ label: String(y), value: HEADLINE[y].cpi, text: fmt(HEADLINE[y].cpi, 1) + "%" })),
    { label: "December inflation, 2020 to 2024", format: (v) => v.toFixed(1) + "%" })}
  ${sourceLine(SOURCES.cpi + ", 2020–2024")}
  <p>Inflation spiked to 5.51% at the end of 2022, when subsidised fuel prices were
  raised, then fell back inside the target band. By December 2024 it was ${fmt(HEADLINE[2024].cpi)}%,
  near the bottom of the band.</p>
</section>
<h2>Reading the number</h2>
<ul class="tight">
  <li><strong>December year on year</strong> compares prices in December with the previous December. It is the headline rate in BPS releases.</li>
  <li><strong>Food prices</strong> move the index most from month to month: rice, cooking oil and chilli are the usual drivers.</li>
  <li><strong>Administered prices</strong> — fuel, electricity, transport fares — move in steps when the government changes them, as in September 2022.</li>
  <li><strong>Core inflation</strong> strips out volatile food and administered prices, and stayed near 2% through 2024.</li>
</ul>
<p><a href="#/data">How inflation is measured →</a></p>`;
}

export function labour(year) {
  const h = HEADLINE[year];
  return `
<p class="kicker">Labour</p>
<h1>Who is working</h1>
<p class="lede">Unemployment was ${fmt(h.unemp)}% in August ${year} (BPS) — the lowest in the
series shown here, down from 7.07% in the pandemic year 2020.</p>
${yearPicker(year)}
<div class="kpis">
  ${kpi("Unemployment", `${fmt(h.unemp)}%`, `${SOURCES.unemp}, ${year}`)}
  ${kpi("Labour force", `${fmt(LABOUR_2024.labourForce, 1)} million`, "BPS, August 2024")}
  ${kpi("Employed", `${fmt(LABOUR_2024.employed, 1)} million`, "BPS, August 2024")}
</div>
<section class="card">
  <h3>Unemployment, August, 2020–2024</h3>
  ${lineChart(YEARS.map((y) => ({ label: String(y), value: HEADLINE[y].unemp, text: fmt(HEADLINE[y].unemp, 1) + "%" })),
    { label: "Open unemployment rate, 2020 to 2024", format: (v) => v.toFixed(1) + "%" })}
  ${sourceLine(SOURCES.unemp + ", 2020–2024")}
  <p>Unemployment has fallen every year since 2020. Even so, ${fmt(LABOUR_2024.unemployed, 1)} million
  people were looking for work in August 2024, and youth unemployment runs far above the headline rate.</p>
</section>
<h2>Beyond the headline rate</h2>
<ul class="tight">
  <li><strong>Informal work:</strong> about six in ten workers are informal — no contract, no social security — so the unemployment rate alone understates insecurity (BPS, August 2024).</li>
  <li><strong>Underemployment:</strong> millions more work fewer than 35 hours a week and want more hours.</li>
  <li><strong>Youth:</strong> unemployment among 15–24 year olds is several times the national rate, the usual pattern in a young country.</li>
  <li><strong>Women:</strong> women's labour-force participation is well below men's, so the headline rate hides a large gap in who works at all.</li>
</ul>
<p class="source">${LABOUR_2024.note}</p>`;
}

export function regions(state) {
  const sel = PROVINCES.find((p) => p.name === state.province) || PROVINCES[0];
  return `
<p class="kicker">Regions</p>
<h1>Compare the provinces</h1>
<p class="lede">Pick a province to see its place in Indonesia at a glance, then browse the
full table below. All figures are BPS, 2024.</p>
<div class="toolbar">
  <label for="province">Province</label>
  <select id="province" data-control="province">${PROVINCES.map((p) =>
    `<option value="${esc(p.name)}"${p.name === sel.name ? " selected" : ""}>${esc(p.name)}</option>`).join("")}</select>
</div>
<div class="kpis">
  ${kpi(sel.name, `${fmt(sel.pop)} million people`, `Rank #${PROVINCES.indexOf(sel) + 1} of the twelve largest`)}
  ${kpi("Share of Indonesia", `${fmt(provinceShare(sel), 1)}%`, "BPS, 2024")}
  ${kpi("Density", `${fmtInt(density(sel))} per km²`, `Area ${fmtInt(sel.area)} km², BPS 2024`)}
</div>
${barChart(PROVINCES.map((p) => ({
  label: p.name, value: p.pop, text: fmt(p.pop, 1) + "m",
  color: p.name === sel.name ? "#c2700e" : "#0e6b5c",
})), { label: "Population of the twelve largest provinces", unit: "Million people, 2024", labelWidth: 150 })}
<p class="source">${PROVINCE_NOTE}</p>
<div class="note"><strong>Java's weight:</strong> West, East and Central Java plus Banten,
Jakarta and Yogyakarta together hold about 56% of Indonesians on roughly 7% of the
country's land. Every national average is, in practice, a Java-weighted average.</div>`;
}

export function dataPage() {
  return `
<p class="kicker">Data &amp; sources</p>
<h1>Where every number comes from</h1>
<p class="lede">Every figure on this site names its source and year on the page where it
appears. This page lists all datasets in one place, and lets you download the
headline data as a CSV file.</p>
<div class="toolbar">
  <button id="download" data-control="download">Download headline data (CSV)</button>
  <span class="muted">Population, GDP, growth, inflation, unemployment, poverty and HDI, 2020–2024.</span>
</div>
<div class="table-wrap"><table>
  <thead><tr><th>Dataset</th><th>Source</th><th>Year</th><th>Coverage</th></tr></thead>
  <tbody>${DATASETS.map((d) => `<tr><td>${esc(d.dataset)}</td><td>${esc(d.source)}</td><td>${esc(d.year)}</td><td>${esc(d.coverage)}</td></tr>`).join("")}</tbody>
</table></div>
<h2>Definitions</h2>
<ul class="tight">
  <li><strong>GDP</strong> is the value of all goods and services produced in the country, in current US dollars (World Bank).</li>
  <li><strong>Real GDP growth</strong> is GDP growth after removing price changes (BPS national accounts).</li>
  <li><strong>Inflation</strong> is the December year-on-year change in the consumer price index (BPS).</li>
  <li><strong>Unemployment</strong> is the share of the labour force without work but available for and seeking work, August survey (BPS).</li>
  <li><strong>Poverty rate</strong> is the share of people living below the BPS poverty line, September (BPS).</li>
  <li><strong>HDI</strong> is the Human Development Index, combining health, education and income on a 0–100 scale (BPS).</li>
  <li><strong>Density</strong> is people per square kilometre, computed from the population and area shown.</li>
</ul>
<h2>Method note</h2>
<p>Figures are rounded official estimates as published by BPS (Statistics Indonesia)
and the World Bank. Sector shares are rounded and sum to 100%. Province populations
are mid-year estimates. Where a figure is approximate — for example the informal-work
share — the text says so. Nothing on this site is fetched from the network.</p>`;
}

export function about() {
  return `
<p class="kicker">About</p>
<h1>About StatNusa</h1>
<p class="lede">StatNusa is an independent portal that puts Indonesia's headline statistics
in one place, in plain language, with every figure sourced.</p>
<h2>Why this site exists</h2>
<p>National statistics are published across dozens of releases, tables and PDFs.
A student checking the population, a journalist checking growth, or a business
checking inflation should not have to hunt through all of them. StatNusa gathers
the numbers people actually look up — population, economy, prices, work, regions —
and shows each one with its source and year, so it can be checked.</p>
<h2>What it is not</h2>
<ul class="tight">
  <li>Not an official publication: StatNusa is independent. The official figures come from BPS (Statistics Indonesia) and the World Bank, linked in <a href="#/data">Data &amp; sources</a>.</li>
  <li>Not a forecast: every number here describes the past, with its year attached.</li>
  <li>Not a copy: the design, text and charts are original, written for this site.</li>
</ul>
<h2>How to use it</h2>
<p>Start at the <a href="#/">Overview</a> for the headlines, pick a year to move
through time, then follow the sections: <a href="#/population">Population</a> for
who lives where, <a href="#/economy">Economy</a> for GDP and trade,
<a href="#/prices">Prices</a> for inflation, <a href="#/labour">Labour</a> for work,
and <a href="#/regions">Regions</a> to compare provinces. Everything works offline:
the site ships with its own files and fetches nothing.</p>`;
}

export function notFound() {
  return `
<p class="kicker">Not found</p>
<h1>There is no page here</h1>
<p class="lede">The address you followed does not match a section of this site.</p>
<p><a href="#/">Back to the Overview →</a></p>`;
}
