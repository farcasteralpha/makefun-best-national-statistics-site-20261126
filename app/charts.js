// Small SVG charts, drawn from the data with no library: a horizontal
// bar chart and a line chart with labelled axes. Every value shown is
// also written as text, so the chart reads without colour alone.

const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

export function barChart(rows, opts = {}) {
  const width = opts.width || 640;
  const rowH = 34;
  const labelW = opts.labelWidth || 190;
  const height = rows.length * rowH + 34;
  const max = Math.max(...rows.map((r) => r.value), 0.0001);
  const plotW = width - labelW - 70;
  const bars = rows
    .map((r, i) => {
      const y = 8 + i * rowH;
      const w = Math.max(2, (r.value / max) * plotW);
      return `<text class="bar-label" x="0" y="${y + 15}">${esc(r.label)}</text>` +
        `<rect x="${labelW}" y="${y}" width="${w}" height="20" rx="3" fill="${r.color || "#0e6b5c"}"></rect>` +
        `<text class="bar-value" x="${labelW + w + 8}" y="${y + 15}">${esc(r.text)}</text>`;
    })
    .join("");
  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(opts.label || "Bar chart")}">` +
    `<line class="gridline" x1="${labelW}" y1="0" x2="${labelW}" y2="${height - 26}"></line>${bars}` +
    `<text class="axis" x="${labelW}" y="${height - 6}">${esc(opts.unit || "")}</text></svg>`;
}

export function lineChart(points, opts = {}) {
  const width = opts.width || 640;
  const height = opts.height || 300;
  const padL = 52, padR = 16, padT = 18, padB = 34;
  const vals = points.map((p) => p.value);
  let lo = Math.min(...vals), hi = Math.max(...vals);
  if (hi === lo) { hi += 1; lo -= 1; }
  const span = hi - lo;
  lo -= span * 0.15; hi += span * 0.15;
  const x = (i) => padL + (i * (width - padL - padR)) / Math.max(points.length - 1, 1);
  const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * (height - padT - padB);
  // Gridlines at round numbers: pick a 1-2-5 step that gives 3-5 lines.
  const rawStep = span / 4;
  const mag = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const step = [1, 2, 5, 10].map((m) => m * mag).find((s) => s >= rawStep) || 10 * mag;
  const ticks = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) ticks.push(v);
  const grid = ticks.map((gv) => {
    const gy = y(gv);
    return `<line class="gridline" x1="${padL}" y1="${gy}" x2="${width - padR}" y2="${gy}"></line>` +
      `<text class="axis" x="${padL - 8}" y="${gy + 4}" text-anchor="end">${esc(opts.format ? opts.format(gv) : gv.toFixed(1))}</text>`;
  }).join("");
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  const dots = points.map((p, i) => {
    // End labels anchor inward so they are never clipped by the chart edge.
    const anchor = i === 0 ? "start" : i === points.length - 1 ? "end" : "middle";
    return `<circle class="dot" cx="${x(i)}" cy="${y(p.value)}" r="5"></circle>` +
      `<text class="bar-value" x="${x(i)}" y="${y(p.value) - 11}" text-anchor="${anchor}">${esc(p.text)}</text>` +
      `<text class="axis" x="${x(i)}" y="${height - 10}" text-anchor="middle">${esc(p.label)}</text>`;
  }).join("");
  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(opts.label || "Line chart")}">` +
    `${grid}<path class="line" d="${path}"></path>${dots}</svg>`;
}
