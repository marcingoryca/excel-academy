/* ============================================================
   ARKUSZ — generatory podglądów wykresów (inline SVG)
   ============================================================ */
window.ARKUSZ = window.ARKUSZ || {};

(function () {
  const A = window.ARKUSZ;
  const GREEN = "var(--green)";
  const ACCENT = "var(--accent-2)";
  const AMBER = "var(--amber)";
  const RED = "var(--red)";
  const LINE = "var(--line)";
  const STRONG = "var(--line-strong)";
  const MUTED = "var(--muted)";
  const INK = "var(--ink)";
  const FONT = "Manrope, 'Segoe UI', sans-serif";
  const MONO = "'JetBrains Mono', Consolas, monospace";

  const esc = (s) =>
    String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

  const txt = (x, y, s, o) => {
    o = o || {};
    return `<text x="${x}" y="${y}" fill="${o.fill || MUTED}" font-family="${
      o.mono ? MONO : FONT
    }" font-size="${o.size || 8}" font-weight="${o.weight || 600}" text-anchor="${
      o.anchor || "start"
    }"${o.opacity ? ` opacity="${o.opacity}"` : ""}>${esc(s)}</text>`;
  };

  const svg = (inner, vb) =>
    `<svg viewBox="${vb || "0 0 320 180"}" preserveAspectRatio="xMidYMid meet" role="img" aria-hidden="true">${inner}</svg>`;

  /* ----------------------------------------------------------
     Wykresy katalogowe
     ---------------------------------------------------------- */

  function column() {
    const vals = [52, 74, 61, 96, 82, 108];
    const labels = ["I", "II", "III", "IV", "V", "VI"];
    const base = 146;
    const top = 24;
    const left = 30;
    const right = 300;
    const gap = 12;
    const max = 120;
    const w = (right - left - gap * (vals.length - 1)) / vals.length;
    let out = `<line x1="${left - 8}" y1="${base}" x2="${right}" y2="${base}" stroke="${STRONG}" stroke-width="1"/>`;
    out += `<line x1="${left - 8}" y1="${base}" x2="${left - 8}" y2="${top}" stroke="${STRONG}" stroke-width="1"/>`;
    vals.forEach((v, i) => {
      const h = (v / max) * (base - top);
      const x = left + i * (w + gap);
      const y = base - h;
      out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.5" fill="${
        i === vals.length - 1 ? ACCENT : GREEN
      }" opacity="${i === vals.length - 1 ? 1 : 0.82}"/>`;
      out += txt(x + w / 2, base + 12, labels[i], { anchor: "middle", size: 7 });
    });
    out += txt(left - 8, top - 5, "120", { size: 6.5, mono: true });
    out += txt(left - 8, base + 12, "0", { size: 6.5, mono: true, anchor: "end" });
    return svg(out);
  }

  function bar() {
    const rows = [
      ["Północ", 88],
      ["Zachód", 72],
      ["Południe", 61],
      ["Wschód", 47],
      ["Centrum", 33]
    ];
    const left = 66;
    const right = 296;
    const top = 22;
    const gap = 10;
    const max = 100;
    const h = 16;
    let out = "";
    rows.forEach((r, i) => {
      const y = top + i * (h + gap);
      const w = (r[1] / max) * (right - left);
      out += `<rect x="${left}" y="${y}" width="${w}" height="${h}" rx="3" fill="${
        i === 0 ? ACCENT : GREEN
      }" opacity="${i === 0 ? 1 : 0.8}"/>`;
      out += txt(left - 8, y + 11, r[0], { anchor: "end", size: 7.5 });
      out += txt(left + w + 6, y + 11, String(r[1]), { size: 7, mono: true });
    });
    out += `<line x1="${left}" y1="${top - 4}" x2="${left}" y2="${top + rows.length * (h + gap)}" stroke="${LINE}" stroke-width="1"/>`;
    return svg(out);
  }

  function line() {
    const vals = [38, 52, 45, 66, 61, 84, 92];
    const labels = ["sty", "lut", "mar", "kwi", "maj", "cze", "lip"];
    const left = 30;
    const right = 296;
    const base = 146;
    const top = 28;
    const max = 110;
    const step = (right - left) / (vals.length - 1);
    const pts = vals.map((v, i) => [left + i * step, base - (v / max) * (base - top)]);
    const path = pts.map((p, i) => `${i ? "L" : "M"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
    let out = `<path d="${path} L ${right} ${base} L ${left} ${base} Z" fill="${GREEN}" opacity="0.09"/>`;
    out += `<line x1="${left - 6}" y1="${base}" x2="${right}" y2="${base}" stroke="${STRONG}" stroke-width="1"/>`;
    out += `<path d="${path}" fill="none" stroke="${GREEN}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
    pts.forEach((p, i) => {
      out += `<circle cx="${p[0]}" cy="${p[1]}" r="${i === pts.length - 1 ? 3.4 : 2}" fill="${
        i === pts.length - 1 ? ACCENT : GREEN
      }"/>`;
      out += txt(p[0], base + 12, labels[i], { anchor: "middle", size: 6.5 });
    });
    out += txt(right, pts[pts.length - 1][1] - 9, "92", {
      anchor: "end",
      size: 8,
      mono: true,
      fill: GREEN
    });
    return svg(out);
  }

  function area() {
    const a = [30, 44, 40, 58, 55, 72, 78];
    const b = [16, 20, 24, 26, 31, 34, 39];
    const left = 30;
    const right = 296;
    const base = 146;
    const top = 26;
    const max = 100;
    const step = (right - left) / (a.length - 1);
    const pa = a.map((v, i) => [left + i * step, base - (v / max) * (base - top)]);
    const pb = b.map((v, i) => [left + i * step, base - (v / max) * (base - top)]);
    const linePath = (pts) => pts.map((p, i) => `${i ? "L" : "M"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
    let out = `<path d="${linePath(pa)} L ${right} ${base} L ${left} ${base} Z" fill="${GREEN}" opacity="0.14"/>`;
    out += `<path d="${linePath(pb)} L ${right} ${base} L ${left} ${base} Z" fill="${ACCENT}" opacity="0.18"/>`;
    out += `<line x1="${left - 6}" y1="${base}" x2="${right}" y2="${base}" stroke="${STRONG}" stroke-width="1"/>`;
    out += `<path d="${linePath(pa)}" fill="none" stroke="${GREEN}" stroke-width="2.2" stroke-linejoin="round"/>`;
    out += `<path d="${linePath(pb)}" fill="none" stroke="${ACCENT}" stroke-width="2.2" stroke-linejoin="round"/>`;
    out += txt(left, base + 14, "kanał własny", { size: 7, fill: GREEN });
    out += txt(right, base + 14, "partnerzy", { size: 7, fill: ACCENT, anchor: "end" });
    return svg(out);
  }

  function scatter() {
    const points = [
      [0.12, 0.22], [0.18, 0.3], [0.22, 0.25], [0.28, 0.38], [0.32, 0.34],
      [0.36, 0.46], [0.4, 0.4], [0.45, 0.55], [0.5, 0.48], [0.54, 0.62],
      [0.58, 0.57], [0.62, 0.7], [0.66, 0.64], [0.7, 0.76], [0.74, 0.7],
      [0.78, 0.83], [0.82, 0.78], [0.86, 0.9], [0.9, 0.84], [0.35, 0.72]
    ];
    const left = 34;
    const right = 296;
    const base = 146;
    const top = 24;
    const px = (v) => left + v * (right - left);
    const py = (v) => base - v * (base - top);
    let out = `<line x1="${left - 6}" y1="${base}" x2="${right}" y2="${base}" stroke="${STRONG}" stroke-width="1"/>`;
    out += `<line x1="${left - 6}" y1="${base}" x2="${left - 6}" y2="${top}" stroke="${STRONG}" stroke-width="1"/>`;
    out += `<line x1="${px(0.06)}" y1="${py(0.16)}" x2="${px(0.94)}" y2="${py(0.9)}" stroke="${AMBER}" stroke-width="1.4" stroke-dasharray="4 4" opacity="0.85"/>`;
    points.forEach((p, i) => {
      out += `<circle cx="${px(p[0]).toFixed(1)}" cy="${py(p[1]).toFixed(1)}" r="${
        i === points.length - 1 ? 4 : 2.8
      }" fill="${i === points.length - 1 ? RED : GREEN}" opacity="${i === points.length - 1 ? 1 : 0.62}"/>`;
    });
    out += txt(right, top - 2, "trend", { anchor: "end", size: 6.5, fill: AMBER });
    out += txt(left - 6, base + 13, "budżet →", { size: 7 });
    out += txt(left - 12, top + 4, "sprzedaż", { size: 7, anchor: "end" });
    return svg(out);
  }

  function pie() {
    const data = [
      { v: 42, c: GREEN },
      { v: 26, c: ACCENT },
      { v: 18, c: AMBER },
      { v: 14, c: STRONG }
    ];
    const cx = 104;
    const cy = 92;
    const r = 62;
    const pt = (deg) => {
      const a = ((deg - 90) * Math.PI) / 180;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    };
    let start = 0;
    let out = "";
    data.forEach((d, i) => {
      const end = start + (d.v / 100) * 360;
      const p0 = pt(start);
      const p1 = pt(end);
      const large = end - start > 180 ? 1 : 0;
      out += `<path d="M ${cx} ${cy} L ${p0[0].toFixed(1)} ${p0[1].toFixed(1)} A ${r} ${r} 0 ${large} 1 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} Z" fill="${d.c}" stroke="var(--surface)" stroke-width="2" opacity="${i === 0 ? 1 : 0.85}"/>`;
      start = end;
    });
    out += `<circle cx="${cx}" cy="${cy}" r="27" fill="var(--surface)"/>`;
    out += txt(cx, cy - 1, "100%", { anchor: "middle", size: 9, mono: true, fill: INK, weight: 500 });
    out += txt(cx, cy + 11, "sprzedaż", { anchor: "middle", size: 6.5 });
    const names = ["Północ", "Zachód", "Południe", "Wschód"];
    data.forEach((d, i) => {
      const y = 44 + i * 22;
      out += `<rect x="200" y="${y - 7}" width="7" height="7" rx="2" fill="${d.c}"/>`;
      out += txt(213, y, names[i], { size: 7.5, fill: INK });
      out += txt(286, y, d.v + "%", { size: 7.5, mono: true, anchor: "end" });
    });
    return svg(out);
  }

  function histogram() {
    const vals = [6, 14, 26, 44, 62, 70, 58, 40, 24, 11];
    const left = 28;
    const right = 298;
    const base = 148;
    const top = 26;
    const max = 76;
    const w = (right - left) / vals.length;
    let out = `<line x1="${left - 4}" y1="${base}" x2="${right}" y2="${base}" stroke="${STRONG}" stroke-width="1"/>`;
    vals.forEach((v, i) => {
      const h = (v / max) * (base - top);
      const x = left + i * w;
      out += `<rect x="${x + 1}" y="${base - h}" width="${w - 2}" height="${h}" fill="${
        i === 5 ? ACCENT : GREEN
      }" opacity="${i === 5 ? 1 : 0.55}"/>`;
    });
    const avgX = left + w * 5.4;
    out += `<line x1="${avgX}" y1="${top - 4}" x2="${avgX}" y2="${base}" stroke="${AMBER}" stroke-width="1.2" stroke-dasharray="3 3"/>`;
    out += txt(avgX + 5, top + 2, "mediana", { size: 6.5, fill: AMBER });
    out += txt(left, base + 13, "przedziały kwot", { size: 7 });
    out += txt(right, base + 13, "częstość", { size: 7, anchor: "end" });
    return svg(out);
  }

  function waterfall() {
    const steps = [
      { label: "start", from: 0, to: 80, c: GREEN },
      { label: "+ nowi", from: 80, to: 100, c: ACCENT },
      { label: "− koszty", from: 85, to: 100, c: RED },
      { label: "+ upsell", from: 85, to: 97, c: ACCENT },
      { label: "− zwroty", from: 89, to: 97, c: RED },
      { label: "koniec", from: 0, to: 89, c: GREEN }
    ];
    const left = 28;
    const right = 298;
    const base = 150;
    const top = 26;
    const max = 112;
    const gap = 8;
    const w = (right - left - gap * (steps.length - 1)) / steps.length;
    let out = `<line x1="${left - 4}" y1="${base}" x2="${right}" y2="${base}" stroke="${STRONG}" stroke-width="1"/>`;
    steps.forEach((s, i) => {
      const x = left + i * (w + gap);
      const y = base - (s.to / max) * (base - top);
      const h = ((s.to - s.from) / max) * (base - top);
      out += `<rect x="${x}" y="${y}" width="${w}" height="${Math.max(h, 2)}" rx="2" fill="${s.c}" opacity="${i === 0 || i === steps.length - 1 ? 0.9 : 0.78}"/>`;
      out += txt(x + w / 2, base + 12, s.label, { anchor: "middle", size: 6.3 });
      if (i < steps.length - 1) {
        const nextX = left + (i + 1) * (w + gap);
        const level = base - (s.to / max) * (base - top);
        out += `<line x1="${x + w}" y1="${level}" x2="${nextX}" y2="${level}" stroke="${STRONG}" stroke-width="0.8" stroke-dasharray="2 2"/>`;
      }
    });
    return svg(out);
  }

  const builders = {
    column: column,
    bar: bar,
    line: line,
    area: area,
    scatter: scatter,
    pie: pie,
    histogram: histogram,
    waterfall: waterfall
  };

  A.svg = function (id) {
    const fn = builders[id];
    return fn ? fn() : "";
  };

  /* ----------------------------------------------------------
     Rozkład normalny
     ---------------------------------------------------------- */

  A.svgNormal = function () {
    const W = 520;
    const H = 236;
    const cx = 250;
    const base = 188;
    const amp = 132;
    const scale = 58;
    const y = (z) => base - amp * Math.exp(-(z * z) / 2);

    const area = (a, b, opacity) => {
      let d = `M ${(cx + a * scale).toFixed(1)} ${base}`;
      for (let z = a; z <= b + 0.0001; z += 0.05) {
        d += ` L ${(cx + z * scale).toFixed(1)} ${y(z).toFixed(1)}`;
      }
      d += ` L ${(cx + b * scale).toFixed(1)} ${base} Z`;
      return `<path d="${d}" fill="${GREEN}" opacity="${opacity}"/>`;
    };

    let curve = "";
    for (let z = -3.6; z <= 3.6; z += 0.04) {
      curve += `${curve ? "L" : "M"} ${(cx + z * scale).toFixed(1)} ${y(z).toFixed(1)} `;
    }

    let out = `<line x1="${cx - 3.7 * scale}" y1="${base}" x2="${cx + 3.7 * scale}" y2="${base}" stroke="${STRONG}" stroke-width="1"/>`;
    out += area(-2, 2, 0.08);
    out += area(-1, 1, 0.16);
    out += `<path d="${curve}" fill="none" stroke="${GREEN}" stroke-width="2.6" stroke-linecap="round"/>`;

    [-3, -2, -1, 0, 1, 2, 3].forEach((z) => {
      const x = cx + z * scale;
      out += `<line x1="${x}" y1="${base}" x2="${x}" y2="${base + 4}" stroke="${STRONG}" stroke-width="1"/>`;
      out += txt(x, base + 17, z === 0 ? "0" : `${z > 0 ? "+" : ""}${z}σ`, {
        anchor: "middle",
        size: 7,
        mono: true
      });
      if (z === -1 || z === 1 || z === -2 || z === 2) {
        out += `<line x1="${x}" y1="${y(z)}" x2="${x}" y2="${base}" stroke="${GREEN}" stroke-width="0.8" stroke-dasharray="2 3" opacity="0.5"/>`;
      }
    });

    out += `<line x1="${cx - scale}" y1="${base - 118}" x2="${cx + scale}" y2="${base - 118}" stroke="${AMBER}" stroke-width="1.2" stroke-dasharray="3 3"/>`;
    out += txt(cx, base - 124, "68%", { anchor: "middle", size: 8, fill: AMBER, mono: true });
    out += `<rect x="26" y="20" width="8" height="8" rx="2" fill="${GREEN}" opacity="0.16"/>`;
    out += txt(40, 27, "±1σ ≈ 68%", { size: 8 });
    out += `<rect x="126" y="20" width="8" height="8" rx="2" fill="${GREEN}" opacity="0.08"/>`;
    out += txt(140, 27, "±2σ ≈ 95%", { size: 8 });
    out += txt(236, 27, "±3σ ≈ 99,7%", { size: 8 });
    out += txt(cx, 48, "rozkład normalny", {
      anchor: "middle",
      size: 11,
      fill: INK,
      weight: 700
    });
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Krzywa rozkładu normalnego z zaznaczonymi odchyleniami standardowymi">${out}</svg>`;
  };

  /* ----------------------------------------------------------
     Wykres pudełkowy
     ---------------------------------------------------------- */

  A.svgBox = function () {
    const W = 320;
    const H = 180;
    const left = 28;
    const right = 292;
    const mid = 92;
    const q1 = 98;
    const q3 = 218;
    const med = 156;
    const lo = 48;
    const hi = 268;
    const out1 = 284;
    let out = `<line x1="${left}" y1="${mid}" x2="${right}" y2="${mid}" stroke="${LINE}" stroke-width="1"/>`;
    out += `<line x1="${lo}" y1="${mid}" x2="${q1}" y2="${mid}" stroke="${STRONG}" stroke-width="1.4"/>`;
    out += `<line x1="${q3}" y1="${mid}" x2="${hi}" y2="${mid}" stroke="${STRONG}" stroke-width="1.4"/>`;
    out += `<line x1="${lo}" y1="${mid - 16}" x2="${lo}" y2="${mid + 16}" stroke="${STRONG}" stroke-width="1.4"/>`;
    out += `<line x1="${hi}" y1="${mid - 16}" x2="${hi}" y2="${mid + 16}" stroke="${STRONG}" stroke-width="1.4"/>`;
    out += `<rect x="${q1}" y="${mid - 26}" width="${q3 - q1}" height="52" rx="4" fill="${GREEN}" opacity="0.14" stroke="${GREEN}" stroke-width="1.4"/>`;
    out += `<line x1="${med}" y1="${mid - 26}" x2="${med}" y2="${mid + 26}" stroke="${GREEN}" stroke-width="2.4"/>`;
    out += `<circle cx="${out1}" cy="${mid}" r="3.4" fill="${RED}"/>`;
    out += txt(q1, mid - 36, "Q1", { anchor: "middle", size: 7, mono: true });
    out += txt(med, mid - 36, "mediana", { anchor: "middle", size: 7, mono: true, fill: GREEN });
    out += txt(q3, mid - 36, "Q3", { anchor: "middle", size: 7, mono: true });
    out += txt(out1, mid - 12, "outlier", { anchor: "middle", size: 6.5, fill: RED });
    out += txt(left, mid + 38, "IQR = Q3 − Q1", { size: 7 });
    out += txt(right, mid + 38, "szerokość środkowej połowy", { size: 7, anchor: "end" });
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Wykres pudełkowy z kwartylami i wartością odstającą">${out}</svg>`;
  };

  /* ----------------------------------------------------------
     Anatomia wykresu
     ---------------------------------------------------------- */

  A.svgAnatomy = function () {
    const W = 520;
    const H = 300;
    const base = 242;
    const top = 92;
    const left = 54;
    const right = 470;
    const vals = [42, 58, 51, 74, 68, 92];
    const labels = ["sty", "lut", "mar", "kwi", "maj", "cze"];
    const max = 100;
    const gap = 18;
    const w = (right - left - gap * (vals.length - 1)) / vals.length;
    let out = txt(34, 40, "Północ rośnie najszybciej", { size: 15, fill: INK, weight: 700 });
    out += txt(34, 57, "Sprzedaż miesięczna, mln zł", { size: 8.5 });
    out += `<line x1="${left - 8}" y1="${base}" x2="${right}" y2="${base}" stroke="${STRONG}" stroke-width="1"/>`;
    out += `<line x1="${left - 8}" y1="${base}" x2="${left - 8}" y2="${top}" stroke="${LINE}" stroke-width="1"/>`;
    out += txt(left - 12, base + 2, "0", { anchor: "end", size: 7, mono: true });
    out += txt(left - 12, top + 4, "100", { anchor: "end", size: 7, mono: true });
    vals.forEach((v, i) => {
      const h = (v / max) * (base - top);
      const x = left + i * (w + gap);
      const y = base - h;
      const isLast = i === vals.length - 1;
      out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${
        isLast ? ACCENT : GREEN
      }" opacity="${isLast ? 1 : 0.78}"/>`;
      out += txt(x + w / 2, base + 14, labels[i], { anchor: "middle", size: 7.5 });
      if (isLast) {
        out += txt(x + w / 2, y - 9, "92", {
          anchor: "middle",
          size: 9,
          mono: true,
          fill: GREEN,
          weight: 700
        });
      }
    });

    const badge = (x, y, n) =>
      `<circle cx="${x}" cy="${y}" r="8.5" fill="${GREEN}"/>` +
      `<text x="${x}" y="${y + 3}" fill="#fff" font-family="${MONO}" font-size="8" font-weight="700" text-anchor="middle">${n}</text>`;

    out += badge(478, 35, "1");
    out += badge(444, 200, "2");
    out += badge(38, 248, "3");
    out += badge(436, 130, "4");
    out += badge(478, 76, "5");
    out += txt(34, 282, "Bez siatki, legendy i 3D — zostaje przekaz.", { size: 8, fill: MUTED });
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Przykładowy wykres kolumnowy z oznaczonymi elementami anatomii">${out}</svg>`;
  };
})();
