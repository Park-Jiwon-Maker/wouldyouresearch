/* 우주 리서치 실습 공통 도구: 자료 읽기 · SVG 그래프 · 예상 결과 비교 · 연구 노트 저장
   외부 라이브러리 없이 동작한다. 각 실습 페이지는 window.LAB 에 장 번호를 두고 이 파일을 불러 쓴다. */
const Lab = (() => {
  const NS = "http://www.w3.org/2000/svg";

  // ---------- 자료 ----------
  async function csv(url) {
    const t = await (await fetch(url)).text();
    const lines = t.replace(/\r/g, "").split("\n").filter(l => l.trim() && !l.startsWith("#"));
    const head = lines[0].split(",").map(s => s.trim());
    const num = v => (v === "" || isNaN(+v)) ? v : +v;
    return lines.slice(1).map(l => {
      const c = l.split(","), o = {};
      head.forEach((h, i) => (o[h] = num((c[i] ?? "").trim())));
      return o;
    });
  }
  const json = async url => (await fetch(url)).json();
  const fmt = (v, d = 2) => (v == null || isNaN(v)) ? "—" : (+v).toLocaleString("ko-KR", { minimumFractionDigits: d, maximumFractionDigits: d });

  // ---------- 그래프 ----------
  function el(tag, attrs = {}, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function ticks(a, b, n = 6) {
    const span = b - a, step0 = span / n, p = Math.pow(10, Math.floor(Math.log10(step0)));
    const step = [1, 2, 2.5, 5, 10].map(m => m * p).find(s => s >= step0) || p * 10;
    const out = [];
    for (let v = Math.ceil(a / step) * step; v <= b + 1e-9; v += step) out.push(+v.toFixed(10));
    return out;
  }
  /* plot(target, {series:[{x,y,color,width,dash,label,type:'line'|'dots'|'bars'|'steps'}], xmin,xmax,ymin,ymax,
                    xlabel,ylabel, bands:[{x0,x1,label}], vlines:[{x,label,color}], hlines:[{y,label}], height, logy}) */
  const pen = document.createElement("canvas").getContext("2d");
  function tw(s, px = 12) { pen.font = `${px}px "Noto Sans KR", sans-serif`; return pen.measureText(s).width; }
  function wrap(s, w, px = 12) {
    const out = []; let cur = "";
    for (const word of String(s).split(" ")) {
      const next = cur ? cur + " " + word : word;
      if (cur && tw(next, px) > w) { out.push(cur); cur = word; } else cur = next;
    }
    return cur ? out.concat(cur) : out;
  }
  const watch = window.ResizeObserver ? new ResizeObserver(es => es.forEach(e => {
    const b = e.target; if (b._plot && Math.abs(width(b, b._plot) - b._w) > 8) plot(b, b._plot);
  })) : null;
  const width = (box, o) => Math.round(Math.max(o.minW || 300, Math.min(900, box.clientWidth || 900)));
  /* 그래프는 놓인 자리의 폭에 맞춰 그린다. 그래서 휴대폰에서도 글자 크기가 12px로 같다. */
  function plot(target, o) {
    const box = typeof target === "string" ? document.querySelector(target) : target;
    const W = width(box, o), slim = W < 620;
    const L = slim ? 48 : 64, R = slim ? 20 : 18, inner = W - L - R;
    const legend = o.series.filter(s => s.label), seen = box.clientWidth || W, yl = o.ylabel ? wrap(o.ylabel, Math.min(W, seen) - 8) : [], xl = o.xlabel ? wrap(o.xlabel, W - 12) : [];
    if (W > seen + 20) yl.push("옆으로 밀면 나머지가 보입니다 →");
    let lx = 0, row = 0;
    const lpos = legend.map(s => { const w = tw(s.label) + 36; if (lx && lx + w > (slim ? W - 8 : inner)) { lx = 0; row++; } const q = { x: lx, row }; lx += w; return q; });
    const lrows = legend.length ? row + 1 : 0, bandLab = (o.bands || []).some(b => b.label);
    const T = 10 + yl.length * 16 + lrows * 18 + (bandLab ? 16 : 0), B = 36 + xl.length * 16;
    const base = (o.height || 380) - 78;                                  // 축과 글자를 뺀 그림 자리의 높이
    const H = Math.round((slim ? Math.max(170, Math.min(base, inner * .85)) : base) + T + B);
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": [o.ylabel, o.xlabel].filter(Boolean).join(" / ") });
    if (o.minW) svg.style.minWidth = o.minW + "px";
    const cs = getComputedStyle(document.documentElement);
    const ink = cs.getPropertyValue("--ink").trim() || "#222", hair = cs.getPropertyValue("--hair").trim() || "#ddd";
    const ch = cs.getPropertyValue("--ch").trim() || "#2E8C86";
    const xs = o.series.flatMap(s => s.x), ys = o.series.flatMap(s => s.y);
    const x0 = o.xmin ?? Math.min(...xs), x1 = o.xmax ?? Math.max(...xs);
    let y0 = o.ymin ?? Math.min(0, ...ys), y1 = o.ymax ?? Math.max(...ys) * 1.05;
    const ly = v => o.logy ? Math.log10(Math.max(v, 1e-12)) : v;
    if (o.logy) { y0 = ly(o.ymin ?? Math.min(...ys.filter(v => v > 0))); y1 = ly(o.ymax ?? Math.max(...ys)); }
    const X = v => L + inner * (v - x0) / (x1 - x0);
    const Y = v => H - B - (H - T - B) * (ly(v) - y0) / (y1 - y0 || 1);
    yl.forEach((s, i) => el("text", { x: slim ? 4 : L, y: 13 + i * 16 }, svg).textContent = s);
    legend.forEach((s, i) => {
      const gx = (slim ? 4 : L) + lpos[i].x, gy = 16 + yl.length * 16 + lpos[i].row * 18;
      el("rect", { x: gx, y: gy - 6, width: 14, height: 4, fill: s.color || ink }, svg);
      el("text", { x: gx + 20, y: gy }, svg).textContent = s.label;
    });
    (o.bands || []).forEach(b => {
      el("rect", { x: X(b.x0), y: T, width: Math.max(1, X(b.x1) - X(b.x0)), height: H - T - B, fill: ch, "fill-opacity": .12 }, svg);
      if (b.label) el("text", { x: (X(b.x0) + X(b.x1)) / 2, y: T - 5, "text-anchor": "middle", class: "lab", style: `fill:${ch}` }, svg).textContent = b.label;
    });
    const nx = Math.max(2, Math.min(o.xticks || 8, Math.floor(inner / 44)));
    for (const t of ticks(x0, x1, nx)) {
      el("line", { x1: X(t), x2: X(t), y1: H - B, y2: H - B + 5, stroke: ink }, svg);
      el("text", { x: X(t), y: H - B + 20, "text-anchor": "middle" }, svg).textContent = o.xfmt ? o.xfmt(t) : t;
    }
    const yt = o.logy ? ticks(Math.ceil(y0), Math.floor(y1), 5).map(v => Math.pow(10, v)) : ticks(y0, y1, 5);
    for (const t of yt) {
      el("line", { x1: L, x2: W - R, y1: Y(t), y2: Y(t), stroke: hair }, svg);
      el("text", { x: L - 6, y: Y(t) + 4, "text-anchor": "end" }, svg).textContent = o.yfmt ? o.yfmt(t) : (+t.toPrecision(4));
    }
    el("line", { x1: L, x2: W - R, y1: H - B, y2: H - B, stroke: ink }, svg);
    (o.hlines || []).forEach(h => {
      el("line", { x1: L, x2: W - R, y1: Y(h.y), y2: Y(h.y), stroke: h.color || ink, "stroke-dasharray": "4 4" }, svg);
      if (h.label) el("text", { x: W - R, y: Y(h.y) - 6, "text-anchor": "end", class: "lab" }, svg).textContent = h.label;
    });
    for (const s of o.series) {
      const col = s.color || ink, sw = s.width || 1.4;
      if (s.type === "dots") {
        s.x.forEach((x, i) => el("circle", { cx: X(x), cy: Y(s.y[i]), r: s.r || 2.4, fill: col, "fill-opacity": s.opacity ?? .8 }, svg));
      } else if (s.type === "bars") {
        const bw = s.barWidth ? (X(x0 + s.barWidth) - X(x0)) : 6;
        s.x.forEach((x, i) => el("rect", { x: X(x) - bw / 2, y: Y(s.y[i]), width: Math.max(1, bw - 1), height: Math.max(0, Y(o.logy ? Math.pow(10, y0) : Math.max(y0, 0)) - Y(s.y[i])), fill: col, "fill-opacity": s.opacity ?? .85 }, svg));
      } else {
        const pts = s.x.map((x, i) => `${X(x).toFixed(1)},${Y(s.y[i]).toFixed(1)}`).join(" ");
        el("polyline", { points: pts, fill: "none", stroke: col, "stroke-width": sw, "stroke-dasharray": s.dash || "", "stroke-linejoin": "round" }, svg);
      }
    }
    const used = [];                               // 이미 쓴 이름표의 자리: 겹치면 한 줄 내린다
    (o.vlines || []).forEach(v => {
      el("line", { x1: X(v.x), x2: X(v.x), y1: T, y2: H - B, stroke: v.color || ch, "stroke-width": 1.4, "stroke-dasharray": v.dash || "" }, svg);
      const left = v.label && X(v.x) + 6 + tw(v.label) > W - R;
      const a0 = X(v.x) + (left ? -4 - tw(v.label || "") : 4), a1 = a0 + tw(v.label || ""); let row = 0;
      while (v.label && used.some(u => u.row === row && a0 < u.a1 + 4 && u.a0 < a1 + 4)) row++;
      if (v.label) used.push({ a0, a1, row });
      if (v.label) el("text", { x: X(v.x) + (left ? -4 : 4), y: T + 13 + row * 15, "text-anchor": left ? "end" : "start", class: "lab", style: `fill:${v.color || ch}` }, svg).textContent = v.label;
    });
    xl.forEach((s, i) => el("text", { x: W - R, y: H - B + 38 + i * 16, "text-anchor": "end" }, svg).textContent = s);
    box.innerHTML = "";
    box.appendChild(svg);
    box._plot = o; box._w = W;
    if (watch && !box._watched) { box._watched = true; watch.observe(box); }
    return svg;
  }

  // ---------- 예상 결과와 비교 ----------
  /* compare(target, rows:[{label, mine, expected, tol, digits, unit}]) */
  function compare(target, rows) {
    const box = typeof target === "string" ? document.querySelector(target) : target;
    let h = '<table class="cmp"><tr><th>항목</th><th>내 값</th><th>책의 예상 결과</th><th></th></tr>';
    for (const r of rows) {
      const same = r.mine != null && Math.abs(r.mine - r.expected) <= (r.tol ?? 0);
      h += `<tr><td>${r.label}</td><td class="mono">${fmt(r.mine, r.digits ?? 2)}${r.unit || ""}</td>` +
           `<td class="mono">${fmt(r.expected, r.digits ?? 2)}${r.unit || ""}</td>` +
           `<td class="${same ? "ok" : "diff"}">${same ? "같음" : "다름 (무엇을 바꿨는지 확인하세요)"}</td></tr>`;
    }
    box.innerHTML = h + "</table>";
  }

  // ---------- 연구 노트와 실습 결과지 (assets/card.js) ----------
  function notebook(target, labId, question) {
    const s = document.createElement("script");
    s.src = "../assets/card.js";
    s.onload = () => LabCard.start(target, labId, question);
    document.body.appendChild(s);
  }
  const NOTE = q => q;

  return { csv, json, fmt, plot, compare, notebook, NOTE };
})();
