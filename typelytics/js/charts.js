/**
 * Responsive SVG trend chart renderer for WPM and Accuracy history.
 * Strictly renders real recorded attempts (no synthetic/fake trend changes).
 */

import { formatAttemptDate } from "./analytics.js";

/**
 * Renders an SVG trend chart inside the given container element.
 * @param {HTMLElement} container
 * @param {Array} attempts - Chronological array of attempt objects
 * @param {object} options
 * @param {"wpm" | "accuracy"} options.metric
 * @param {string} options.accentColor
 * @param {string} options.gradientId
 * @param {string} options.unit
 * @param {number} [options.goalValue]
 */
export function renderTrendChart(container, attempts, options) {
  if (!container) return;

  const {
    metric,
    accentColor,
    gradientId,
    unit,
    goalValue
  } = options;

  if (!attempts || attempts.length === 0) {
    container.innerHTML = `<div class="chart-empty">Complete at least one test to plot real ${metric === "wpm" ? "WPM" : "accuracy"} data.</div>`;
    return;
  }

  // Show up to the latest 20 attempts cleanly while keeping chronological order
  const data = attempts.slice(-20);
  const width = 560;
  const height = 220;
  const pad = { top: 20, right: 20, bottom: 32, left: 42 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const rawValues = data.map((d) => Number(d[metric]) || 0);
  let minY = 0;
  let maxY = 100;

  if (metric === "wpm") {
    const peak = Math.max(...rawValues, goalValue || 0, 40);
    maxY = Math.ceil(peak / 10) * 10 + 10;
    minY = 0;
  } else {
    const lowest = Math.min(...rawValues, 85);
    minY = Math.max(0, Math.floor((lowest - 5) / 5) * 5);
    maxY = 100;
    if (maxY - minY < 10) minY = Math.max(0, maxY - 10);
  }

  const ySpan = Math.max(1, maxY - minY);
  const xFor = (i) => {
    if (data.length === 1) return pad.left + plotW / 2;
    return pad.left + (i / (data.length - 1)) * plotW;
  };
  const yFor = (val) => {
    const clamped = Math.max(minY, Math.min(maxY, val));
    return pad.top + plotH - ((clamped - minY) / ySpan) * plotH;
  };

  const points = data.map((d, i) => {
    const val = Number(d[metric]) || 0;
    return {
      x: xFor(i),
      y: yFor(val),
      val,
      attempt: d,
      index: i + 1
    };
  });

  // Gridlines (4 horizontal ticks)
  const ticks = 4;
  let gridSvg = "";
  for (let t = 0; t <= ticks; t++) {
    const val = Math.round(minY + (ySpan * t) / ticks);
    const y = yFor(val);
    gridSvg += `
      <line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${width - pad.right}" y2="${y.toFixed(1)}" class="chart-grid-line" />
      <text x="${pad.left - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" class="chart-axis-text">${val}${metric === "accuracy" ? "%" : ""}</text>
    `;
  }

  // Optional goal line for WPM
  let goalSvg = "";
  if (metric === "wpm" && goalValue && goalValue >= minY && goalValue <= maxY) {
    const gy = yFor(goalValue);
    goalSvg = `
      <line x1="${pad.left}" y1="${gy.toFixed(1)}" x2="${width - pad.right}" y2="${gy.toFixed(1)}" class="chart-goal-line" />
      <text x="${width - pad.right}" y="${(gy - 5).toFixed(1)}" text-anchor="end" class="chart-goal-label">Goal ${goalValue}</text>
    `;
  }

  // Line & area path (when >= 2 points)
  let pathSvg = "";
  if (points.length >= 2) {
    const linePath = points
      .map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(" ");
    const baselineY = pad.top + plotH;
    const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${baselineY} L ${points[0].x.toFixed(1)} ${baselineY} Z`;

    pathSvg = `
      <path d="${areaPath}" fill="url(#${gradientId})" />
      <path d="${linePath}" fill="none" stroke="${accentColor}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
    `;
  }

  // X-axis labels (first, middle, last)
  const labelIndices = new Set([0, points.length - 1]);
  if (points.length >= 5) labelIndices.add(Math.floor((points.length - 1) / 2));

  let xLabelsSvg = "";
  for (const idx of labelIndices) {
    const p = points[idx];
    xLabelsSvg += `
      <text x="${p.x.toFixed(1)}" y="${height - 8}" text-anchor="middle" class="chart-axis-text">#${idx + 1}</text>
    `;
  }

  // Interactive data points
  const dotsSvg = points
    .map((p, idx) => {
      const title = `Attempt #${idx + 1}: ${p.val}${unit} • ${formatAttemptDate(p.attempt.createdAt)}`;
      return `
        <g class="chart-point-group" tabindex="0" role="img" aria-label="${title}"
           data-idx="${idx}"
           data-val="${p.val}${unit}"
           data-date="${formatAttemptDate(p.attempt.createdAt)}"
           data-sub="${p.attempt.difficulty} • ${p.attempt.wpm} WPM • ${p.attempt.accuracy}% acc">
          <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="12" fill="transparent" />
          <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="${accentColor}" stroke="#100B0E" stroke-width="2" class="chart-dot" />
        </g>
      `;
    })
    .join("");

  container.innerHTML = `
    <div class="chart-svg-wrap">
      <svg viewBox="0 0 ${width} ${height}" class="trend-svg" role="img" aria-label="${metric === "wpm" ? "WPM trend chart" : "Accuracy trend chart"}">
        <defs>
          <linearGradient id="${gradientId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${accentColor}" stop-opacity="0.34" />
            <stop offset="100%" stop-color="${accentColor}" stop-opacity="0.01" />
          </linearGradient>
        </defs>
        ${gridSvg}
        ${goalSvg}
        ${pathSvg}
        ${xLabelsSvg}
        ${dotsSvg}
      </svg>
      <div class="chart-tooltip hidden" role="status"></div>
    </div>
  `;

  // Wire hover & focus tooltips
  const wrap = container.querySelector(".chart-svg-wrap");
  const tooltip = container.querySelector(".chart-tooltip");
  const groups = container.querySelectorAll(".chart-point-group");

  const showTip = (group) => {
    const val = group.getAttribute("data-val");
    const date = group.getAttribute("data-date");
    const sub = group.getAttribute("data-sub");
    const dot = group.querySelector(".chart-dot");
    const cx = parseFloat(dot.getAttribute("cx"));
    const cy = parseFloat(dot.getAttribute("cy"));

    tooltip.innerHTML = `<strong>${val}</strong><span>${date}</span><small>${sub}</small>`;
    tooltip.classList.remove("hidden");

    const pctX = (cx / width) * 100;
    const pctY = (cy / height) * 100;
    tooltip.style.left = `${Math.min(82, Math.max(18, pctX))}%`;
    tooltip.style.top = `${Math.max(12, pctY - 12)}%`;
  };

  const hideTip = () => {
    tooltip.classList.add("hidden");
  };

  groups.forEach((group) => {
    group.addEventListener("mouseenter", () => showTip(group));
    group.addEventListener("focus", () => showTip(group));
    group.addEventListener("mouseleave", hideTip);
    group.addEventListener("blur", hideTip);
  });

  wrap.addEventListener("mouseleave", hideTip);
}
