// StatAtlas charts — small canvas renderers, no library.
//
// Each function draws one chart into a <canvas> and labels every
// value on the picture itself, so the figure is readable in a
// screenshot as well as in the table printed beneath it. All drawing
// is synchronous: once the page renders, the chart is finished.

const INK = '#1c2420';
const MUTED = '#6b7280';
const GRID = '#e3ddd0';
const TEAL = '#0e5a4e';
const TEAL_SOFT = '#7fb5a8';
const AMBER = '#d97706';
const AMBER_SOFT = '#f2c078';
const SLATE = '#64748b';

// Size a canvas for its CSS box and the screen's pixel density,
// then hand back a 2d context already scaled to CSS pixels.
function prepareCanvas(canvas) {
  const box = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  const width = Math.max(280, Math.round(box.width));
  const height = Math.round(canvas.getAttribute('data-height') || 260);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  canvas.style.height = `${height}px`;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, width, height);
  return { ctx, width, height };
}

function niceMax(top) {
  const steps = [1, 2, 5, 10, 20, 25, 50, 100];
  for (const step of steps) if (top <= step) return step;
  return Math.ceil(top / 50) * 50;
}

// Vertical bars with a value label on top of each bar.
export function drawBars(canvas, labels, values, opts = {}) {
  const { ctx, width, height } = prepareCanvas(canvas);
  const pad = { left: 44, right: 12, top: 26, bottom: 30 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const top = niceMax(Math.max(...values) * 1.15);
  const accent = opts.accent || TEAL;
  const highlight = typeof opts.highlight === 'number' ? opts.highlight : -1;

  ctx.font = '12px system-ui, sans-serif';
  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let g = 0; g <= 4; g += 1) {
    const y = pad.top + (plotH * g) / 4;
    const val = top * (1 - g / 4);
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();
    ctx.fillText(Number.isInteger(val) ? String(val) : val.toFixed(1), pad.left - 8, y);
  }

  const slot = plotW / values.length;
  const barW = Math.min(64, slot * 0.58);
  values.forEach((value, i) => {
    const barH = (value / top) * plotH;
    const x = pad.left + slot * i + (slot - barW) / 2;
    const y = pad.top + plotH - barH;
    ctx.fillStyle = i === highlight ? AMBER : accent;
    ctx.fillRect(x, y, barW, barH);
    ctx.fillStyle = INK;
    ctx.font = 'bold 13px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(value.toFixed(2).replace(/\.?0+$/, ''), x + barW / 2, y - 5);
    ctx.fillStyle = MUTED;
    ctx.font = '12px system-ui, sans-serif';
    ctx.textBaseline = 'top';
    ctx.fillText(labels[i], x + barW / 2, pad.top + plotH + 8);
  });
}

// A line chart with dots and value labels, for a series over years.
export function drawLine(canvas, labels, values, opts = {}) {
  const { ctx, width, height } = prepareCanvas(canvas);
  const pad = { left: 44, right: 16, top: 26, bottom: 30 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const lo = Math.min(0, ...values);
  const hi = niceMax(Math.max(...values) * 1.12);
  const span = hi - lo || 1;
  const accent = opts.accent || AMBER;

  const point = (i) => ({
    x: pad.left + (plotW * i) / (values.length - 1),
    y: pad.top + plotH * (1 - (values[i] - lo) / span),
  });

  ctx.font = '12px system-ui, sans-serif';
  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let g = 0; g <= 4; g += 1) {
    const y = pad.top + (plotH * g) / 4;
    const val = hi - (span * g) / 4;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();
    ctx.fillText(val.toFixed(1), pad.left - 8, y);
  }

  ctx.strokeStyle = accent;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  values.forEach((_, i) => {
    const p = point(i);
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  });
  ctx.stroke();
  ctx.lineWidth = 1;

  values.forEach((value, i) => {
    const p = point(i);
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.font = 'bold 13px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(value.toFixed(2).replace(/\.?0+$/, ''), p.x, p.y - 10);
    ctx.fillStyle = MUTED;
    ctx.font = '12px system-ui, sans-serif';
    ctx.textBaseline = 'top';
    ctx.fillText(labels[i], p.x, pad.top + plotH + 8);
  });
}

// A donut chart: coloured arcs with a percentage label beside each
// slice in the legend the caller prints under the canvas.
const DONUT_COLORS = [TEAL, AMBER, '#2f7ea8', '#8a6d3b', SLATE, '#4d7c0f'];

export function drawDonut(canvas, slices) {
  const { ctx, width, height } = prepareCanvas(canvas);
  const cx = width / 2;
  const cy = height / 2;
  const outer = Math.min(width, height) / 2 - 14;
  const inner = outer * 0.58;
  const total = slices.reduce((sum, s) => sum + s.value, 0);
  let angle = -Math.PI / 2;
  slices.forEach((slice, i) => {
    const sweep = (slice.value / total) * Math.PI * 2;
    ctx.fillStyle = DONUT_COLORS[i % DONUT_COLORS.length];
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, outer, angle, angle + sweep);
    ctx.closePath();
    ctx.fill();
    angle += sweep;
  });
  ctx.fillStyle = '#faf6ef';
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.font = 'bold 22px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${total}%`, cx, cy - 8);
  ctx.fillStyle = MUTED;
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillText('of total', cx, cy + 14);
}

// Horizontal bars, longest first, for ranking provinces or markets.
export function drawHBars(canvas, rows) {
  const { ctx, width, height } = prepareCanvas(canvas);
  const pad = { left: 118, right: 52, top: 10, bottom: 10 };
  const plotW = width - pad.left - pad.right;
  const top = Math.max(...rows.map((r) => r.value));
  const rowH = (height - pad.top - pad.bottom) / rows.length;
  const barH = Math.min(26, rowH * 0.55);
  rows.forEach((row, i) => {
    const y = pad.top + rowH * i + (rowH - barH) / 2;
    ctx.fillStyle = i === 0 ? AMBER : TEAL;
    ctx.fillRect(pad.left, y, (row.value / top) * plotW, barH);
    ctx.fillStyle = INK;
    ctx.font = '13px system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(row.label, pad.left - 10, y + barH / 2);
    ctx.font = 'bold 13px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(String(row.value), pad.left + (row.value / top) * plotW + 8, y + barH / 2);
  });
}

// A legend line for a donut: colour swatch, label and value.
export function donutLegend(slices) {
  return `<ul class="legend">${slices
    .map(
      (slice, i) => `<li><span class="swatch" style="background:${DONUT_COLORS[i % DONUT_COLORS.length]}"></span>${slice.label} — <strong>${slice.value}%</strong></li>`,
    )
    .join('')}</ul>`;
}
