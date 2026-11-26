/* Mini-bibliothèque de tracés SVG pour les démos.
   Repère cartésien sur papier millimétré aligné sur les graduations (échelles linéaires ou log). */
const Plot = (() => {
  const NS = 'http://www.w3.org/2000/svg';
  let uid = 0;

  // Ces attributs passent par le style en ligne : sinon les règles CSS des classes les écrasent,
  // et var(--token) n'est pas fiable dans un attribut de présentation.
  const STYLE_ATTRS = new Set(['fill', 'stroke', 'stroke-width', 'stroke-opacity', 'stroke-dasharray', 'fill-opacity', 'font-size', 'font-weight', 'font-style', 'font-family']);
  const PX = new Set(['font-size', 'stroke-width']);
  function el(tag, attrs = {}, parent) {
    const e = document.createElementNS(NS, tag);
    // style d'abord : sinon il écraserait les propriétés posées ci-dessous
    if (attrs.style != null) e.setAttribute('style', attrs.style);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || k === 'style') continue;
      if (STYLE_ATTRS.has(k)) e.style.setProperty(k, PX.has(k) && typeof v === 'number' ? `${v}px` : String(v));
      else e.setAttribute(k, v);
    }
    if (parent) parent.appendChild(e);
    return e;
  }
  const fmt = (v, d = 2) => Number(v).toLocaleString('fr-FR', { maximumFractionDigits: d });

  function niceStep(span, count) {
    const raw = span / count, p = 10 ** Math.floor(Math.log10(raw)), m = raw / p;
    return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p;
  }
  function linTicks(a, b, count = 6) {
    const s = niceStep(b - a, count), out = [];
    for (let v = Math.ceil(a / s - 1e-9) * s; v <= b + 1e-9 * Math.abs(s); v += s) out.push(+v.toFixed(10));
    return { major: out, step: s };
  }
  function logTicks(a, b) {
    const major = [], minor = [];
    for (let e = Math.floor(Math.log10(a)); e <= Math.ceil(Math.log10(b)); e++) {
      for (let m = 1; m <= 9; m++) {
        const v = m * 10 ** e;
        if (v < a * 0.999 || v > b * 1.001) continue;
        (m === 1 ? major : minor).push(v);
      }
    }
    return { major, minor };
  }

  function create(svg, o) {
    const W = o.width ?? 960, H = o.height ?? 540;
    const m = Object.assign({ l: 92, r: 24, t: 18, b: 70 }, o.margin || {});
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.classList.add('plot');
    svg.innerHTML = '';
    const id = `clip${++uid}`;
    const defs = el('defs', {}, svg);
    const cp = el('clipPath', { id }, defs);
    el('rect', { x: m.l, y: m.t, width: W - m.l - m.r, height: H - m.t - m.b }, cp);

    const p = {
      svg, W, H, m, x: o.x, y: o.y, xlog: !!o.xlog, ylog: !!o.ylog,
      xlabel: o.xlabel || '', ylabel: o.ylabel || '',
      xfmt: o.xfmt || (v => fmt(v, 3)), yfmt: o.yfmt || (v => fmt(v, 3)),
      xticks: o.xticks, yticks: o.yticks, paper: o.paper !== false,
    };
    p.g = {
      area: el('g', {}, svg),
      grid: el('g', { class: 'p-grid' }, svg),
      axes: el('g', { class: 'p-axes' }, svg),
      data: el('g', { 'clip-path': `url(#${id})` }, svg),
      free: el('g', {}, svg),
      top: el('g', {}, svg),
    };
    const L = v => Math.log10(v);
    p.sx = v => {
      const [a, b] = p.x;
      const t = p.xlog ? (L(v) - L(a)) / (L(b) - L(a)) : (v - a) / (b - a);
      return m.l + t * (W - m.l - m.r);
    };
    p.sy = v => {
      const [a, b] = p.y;
      const t = p.ylog ? (L(v) - L(a)) / (L(b) - L(a)) : (v - a) / (b - a);
      return H - m.b - t * (H - m.t - m.b);
    };
    p.ix = px => {
      const [a, b] = p.x, t = (px - m.l) / (W - m.l - m.r);
      return p.xlog ? 10 ** (L(a) + t * (L(b) - L(a))) : a + t * (b - a);
    };
    p.iy = py => {
      const [a, b] = p.y, t = (H - m.b - py) / (H - m.t - m.b);
      return p.ylog ? 10 ** (L(a) + t * (L(b) - L(a))) : a + t * (b - a);
    };

    p.draw = () => {
      const { area, grid, axes } = p.g;
      area.innerHTML = grid.innerHTML = axes.innerHTML = '';
      const x0 = m.l, x1 = W - m.r, y0 = H - m.b, y1 = m.t;
      el('rect', { class: 'p-area', x: x0, y: y1, width: x1 - x0, height: y0 - y1 }, area);
      const xt = p.xlog ? logTicks(...p.x) : linTicks(...p.x, o.xcount || 7);
      const yt = p.ylog ? logTicks(...p.y) : linTicks(...p.y, o.ycount || 6);
      const xmaj = p.xticks || xt.major, ymaj = p.yticks || yt.major;
      if (p.paper) {
        const minorX = p.xlog ? xt.minor : sub(xt.major, xt.step, p.x);
        const minorY = p.ylog ? yt.minor : sub(yt.major, yt.step, p.y);
        minorX.forEach(v => el('line', { class: 'minor', x1: p.sx(v), x2: p.sx(v), y1: y0, y2: y1 }, grid));
        minorY.forEach(v => el('line', { class: 'minor', y1: p.sy(v), y2: p.sy(v), x1: x0, x2: x1 }, grid));
        xmaj.forEach(v => el('line', { class: 'major', x1: p.sx(v), x2: p.sx(v), y1: y0, y2: y1 }, grid));
        ymaj.forEach(v => el('line', { class: 'major', y1: p.sy(v), y2: p.sy(v), x1: x0, x2: x1 }, grid));
      }
      const ax = el('g', { class: 'p-axis' }, axes);
      el('line', { x1: x0, x2: x1, y1: y0, y2: y0 }, ax);
      el('line', { x1: x0, x2: x0, y1: y0, y2: y1 }, ax);
      const tk = el('g', { class: 'p-tick' }, axes);
      xmaj.forEach(v => {
        el('line', { x1: p.sx(v), x2: p.sx(v), y1: y0, y2: y0 + 8, stroke: 'var(--ink)', 'stroke-width': 2 }, tk);
        el('text', { x: p.sx(v), y: y0 + 32, 'text-anchor': 'middle' }, tk).textContent = p.xfmt(v);
      });
      ymaj.forEach(v => {
        el('line', { x1: x0 - 8, x2: x0, y1: p.sy(v), y2: p.sy(v), stroke: 'var(--ink)', 'stroke-width': 2 }, tk);
        el('text', { x: x0 - 14, y: p.sy(v) + 7, 'text-anchor': 'end' }, tk).textContent = p.yfmt(v);
      });
      if (p.xlabel) el('text', { class: 'p-label', x: x1, y: H - 10, 'text-anchor': 'end' }, axes).textContent = p.xlabel;
      if (p.ylabel) el('text', { class: 'p-label', x: x0 + 12, y: y1 + 24 }, axes).textContent = p.ylabel;
    };
    function sub(major, step, [a, b]) {
      const out = [], s = step / 5;
      for (let v = Math.ceil(a / s - 1e-9) * s; v <= b + 1e-9; v += s) {
        const r = +v.toFixed(10);
        if (!major.some(M => Math.abs(M - r) < s / 10)) out.push(r);
      }
      return out;
    }

    /* Chemin SVG d'une fonction, coupé là où elle n'est pas définie ou sort largement du cadre */
    p.pathOf = (f, a = p.x[0], b = p.x[1], n = 500) => {
      let d = '', pen = false;
      const span = p.H * 4;
      for (let i = 0; i <= n; i++) {
        const x = p.xlog ? 10 ** (L(a) + (i / n) * (L(b) - L(a))) : a + (i / n) * (b - a);
        const y = f(x);
        const ok = Number.isFinite(y) && (!p.ylog || y > 0);
        const py = ok ? p.sy(y) : NaN;
        if (!ok || py < -span || py > span) { pen = false; continue; }
        d += `${pen ? 'L' : 'M'}${p.sx(x).toFixed(1)} ${py.toFixed(1)}`;
        pen = true;
      }
      return d;
    };
    p.fn = (f, attrs = {}, a, b, n) => el('path', { class: 'curve', ...attrs, d: p.pathOf(f, a, b, n) }, p.g.data);
    p.pts = (data, attrs = {}, r = 8) => {
      const g = el('g', {}, p.g.data);
      data.forEach(([x, y]) => el('circle', { class: 'pt', ...attrs, cx: p.sx(x), cy: p.sy(y), r }, g));
      return g;
    };
    p.line = (x1, y1, x2, y2, attrs = {}, layer = 'data') =>
      el('line', { class: 'guide', ...attrs, x1: p.sx(x1), y1: p.sy(y1), x2: p.sx(x2), y2: p.sy(y2) }, p.g[layer]);
    p.dot = (x, y, attrs = {}, r = 9, layer = 'data') => el('circle', { class: 'pt plum', ...attrs, cx: p.sx(x), cy: p.sy(y), r }, p.g[layer]);
    p.text = (x, y, str, attrs = {}, layer = 'top') => {
      const { dx = 0, dy = 0, ...rest } = attrs;
      const t = el('text', { class: 'ann', ...rest, x: p.sx(x) + dx, y: p.sy(y) + dy }, p.g[layer]);
      t.textContent = str;
      return t;
    };
    p.clear = (...layers) => (layers.length ? layers : ['data', 'free', 'top']).forEach(k => (p.g[k].innerHTML = ''));
    p.set = cfg => { Object.assign(p, cfg); p.draw(); };
    /* Coordonnées (données) d'un événement pointeur, robustes à la mise à l'échelle de la scène */
    p.toData = e => {
      const pt = svg.createSVGPoint();
      pt.x = e.clientX; pt.y = e.clientY;
      const q = pt.matrixTransform(svg.getScreenCTM().inverse());
      return [p.ix(q.x), p.iy(q.y), q.x, q.y];
    };
    p.draw();
    return p;
  }

  return { create, el, fmt };
})();
