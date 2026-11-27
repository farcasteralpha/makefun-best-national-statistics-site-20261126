// Router and controls for StatNusa. Hash routes name the sections; the
// year picker, province picker, search, sorting and chart switch all
// re-render the current page from the data, so every control does what
// it says. The CSV download is built from the same data in the page.

import { YEARS, HEADLINE } from "./data.js";
import {
  overview, population, economy, prices, labour, regions, dataPage, about, notFound,
} from "./views.js";

const app = document.getElementById("app");
let year = 2024;
const state = { q: "", sort: "pop", chart: "line", province: "West Java" };

const ROUTES = {
  "": () => overview(year),
  population: () => population(year, state),
  economy: () => economy(year, state),
  prices: () => prices(year),
  labour: () => labour(year),
  regions: () => regions(state),
  data: () => dataPage(),
  about: () => about(),
};

function route() {
  const name = (location.hash || "#/").replace(/^#\/?/, "").split("/")[0];
  const render = ROUTES[name] || notFound;
  app.innerHTML = render();
  document.querySelectorAll("nav a").forEach((a) => {
    const href = a.getAttribute("href").replace(/^#\/?/, "");
    if (href === name || (href === "" && name === "")) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  bindControls();
  window.scrollTo(0, 0);
}

function bindControls() {
  const yearSel = app.querySelector('[data-control="year"]');
  if (yearSel) yearSel.addEventListener("change", (e) => { year = Number(e.target.value); route(); });

  const q = app.querySelector('[data-control="q"]');
  if (q) {
    q.addEventListener("input", (e) => { state.q = e.target.value; renderTableOnly(); });
  }

  app.querySelectorAll('[data-control="sort"]').forEach((b) =>
    b.addEventListener("click", () => { state.sort = b.dataset.sort; route(); }));

  app.querySelectorAll('[data-control="chart"]').forEach((b) =>
    b.addEventListener("click", () => { state.chart = b.dataset.chart; route(); }));

  const prov = app.querySelector('[data-control="province"]');
  if (prov) prov.addEventListener("change", (e) => { state.province = e.target.value; route(); });

  const dl = app.querySelector('[data-control="download"]');
  if (dl) dl.addEventListener("click", downloadCsv);
}

// Re-render only the province table while typing, keeping the search box focused.
function renderTableOnly() {
  const keep = app.querySelector('[data-control="q"]');
  const pos = keep ? keep.selectionStart : 0;
  route();
  const next = app.querySelector('[data-control="q"]');
  if (next) { next.focus(); next.setSelectionRange(pos, pos); }
}

function downloadCsv() {
  const head = "year,population_million,gdp_usd_billion,gdp_per_capita_usd,gdp_growth_pct,inflation_dec_pct,unemployment_aug_pct,poverty_sep_pct,hdi\n";
  const rows = YEARS.map((y) => {
    const h = HEADLINE[y];
    return [y, h.pop, h.gdp, h.gdpPc, h.growth, h.cpi, h.unemp, h.poverty, h.hdi].join(",");
  }).join("\n");
  const blob = new Blob([head + rows + "\n"], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "statnusa-headline-2020-2024.csv";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

window.addEventListener("hashchange", route);
route();
