/* Project map: one theme sits in the middle with its projects around it, and the other
 * themes wait at the edge. Clicking one zooms it into the middle. */

type Point = { x: number; y: number };
type Box = { l: number; t: number; r: number; b: number };

const ZOOM_MS = 700;
const FOCUS_R = 74; // matches the size of .fm-theme in global.css
const LABEL_GAP = 4; // from the edge of the project dot to its title
const DOT_R = 18; // matches the size of .fm-project i in global.css
// Dot radius by project tier: in focus, in focus on phones, and at the edge of another theme.
const TIER_R: Record<string, { focus: number; narrow: number; edge: number }> = {
  1: { focus: 18, narrow: 14, edge: 8 },
  2: { focus: 11, narrow: 9, edge: 6 },
  3: { focus: 6, narrow: 5, edge: 4 },
};

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
const overlap = (a: Box, b: Box, gap: number) =>
  a.l < b.r + gap && b.l < a.r + gap && a.t < b.b + gap && b.t < a.b + gap;
const boxToPoint = (b: Box, p: Point) =>
  Math.hypot(Math.max(b.l - p.x, 0, p.x - b.r), Math.max(b.t - p.y, 0, p.y - b.b));
const crosses = (a: Point, b: Point, box: Box) => {
  for (let i = 1; i < 16; i++) {
    const x = a.x + ((b.x - a.x) * i) / 16;
    const y = a.y + ((b.y - a.y) * i) / 16;
    if (x > box.l && x < box.r && y > box.t && y < box.b) return true;
  }
  return false;
};

export function initFocusMap() {
  const root = document.getElementById('focus-map')!;
  const caption = document.getElementById('fm-caption')!;
  const svg = root.querySelector('svg')!;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  // `now` is what is drawn, `from` and `to` are the two ends of the current zoom.
  const node = <S extends object>(state: S) => ({ now: { ...state }, from: { ...state }, to: { ...state } });

  const themes = [...root.querySelectorAll<HTMLButtonElement>('.fm-theme')].map((el) => ({
    el,
    key: el.dataset.theme!,
    ...node({ x: 0, y: 0, r: FOCUS_R }),
  }));
  const projects = [...root.querySelectorAll<HTMLElement>('.fm-project')].map((el) => ({
    el,
    dot: el.querySelector('i')!,
    label: el.querySelector('span')!,
    size: TIER_R[el.dataset.tier!],
    themes: el.dataset.themes!.split(' '),
    w: 0,
    h: 0,
    ...node({ x: 0, y: 0, r: 0, labelY: 0, show: 0 }),
  }));
  type Project = (typeof projects)[number];

  const links = projects.flatMap((p) =>
    p.themes.map((key) => {
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      svg.append(line);
      return { p, theme: themes.find((t) => t.key === key)!, line };
    }),
  );

  // Start on the theme with the most projects.
  let focus = themes.reduce((a, b) => (+b.el.dataset.count! > +a.el.dataset.count! ? b : a));
  let frame = 0;

  const radius = (p: Project) => (root.clientWidth < 640 ? p.size.narrow : p.size.focus);

  /** Where the project's dot and title sit when its dot is at `at`. Titles point away from the middle. */
  function box(p: Project, at: Point, middle: number): Box {
    const r = radius(p);
    const up = at.y < middle;
    return {
      l: at.x - Math.max(p.w / 2, r),
      r: at.x + Math.max(p.w / 2, r),
      t: up ? at.y - r - LABEL_GAP - p.h : at.y - r,
      b: up ? at.y + r : at.y + r + LABEL_GAP + p.h,
    };
  }

  function layout() {
    const W = root.clientWidth;
    const H = root.clientHeight;
    const c = { x: W / 2, y: H / 2 };
    const narrow = W < 640;
    const outerR = narrow ? 50 : 58;
    const focusR = narrow ? 58 : FOCUS_R;
    const edge = outerR + 18;

    // Other themes: a ring on wide screens, a row above and below on phones.
    const outer = themes.filter((t) => t !== focus);
    const rx = Math.min(W / 2 - edge, 520);
    const ry = H / 2 - edge;
    outer.forEach((t, i) => {
      const angle = (i / outer.length) * 2 * Math.PI - Math.PI;
      if (narrow) {
        const perRow = Math.ceil(outer.length / 2);
        const top = i < perRow;
        const inRow = top ? perRow : outer.length - perRow;
        const col = top ? i : i - perRow;
        t.to = { x: (W * (col + 0.5)) / inRow, y: top ? edge : H - edge, r: outerR };
      } else {
        t.to = { x: c.x + rx * Math.cos(angle), y: c.y + ry * Math.sin(angle), r: outerR };
      }
    });
    focus.to = { ...c, r: focusR };

    // Projects of the other themes: small dots on the edge of their theme.
    for (const t of outer) {
      const mine = projects.filter((p) => !p.themes.includes(focus.key) && p.themes[0] === t.key);
      const away = Math.atan2(t.to.y - c.y, t.to.x - c.x);
      mine.forEach((p, i) => {
        const angle = away + (i - (mine.length - 1) / 2) * 0.3;
        p.to = { x: t.to.x + (outerR + 9) * Math.cos(angle), y: t.to.y + (outerR + 9) * Math.sin(angle), r: p.size.edge, labelY: 0, show: 0 };
      });
    }

    placeProjects(W, H, c, focusR, outer);
  }

  /** Find a spot for each project in focus so that no titles, themes or lines collide. */
  function placeProjects(W: number, H: number, c: Point, focusR: number, outer: typeof themes) {
    const mine = projects.filter((p) => p.themes.includes(focus.key));
    const ring = { x: Math.min(W * 0.27, 290), y: H * 0.31 };
    const spots: Point[] = [];
    for (let x = 20; x < W - 10; x += 16) for (let y = 20; y < H - 10; y += 16) {
      if (Math.abs(x - c.x) < ring.x * 1.5) spots.push({ x, y });
    }
    const at = new Map<Project, Point>(
      mine.map((p, i) => {
        const angle = (i / mine.length) * 2 * Math.PI - Math.PI / 2;
        return [p, { x: c.x + ring.x * Math.cos(angle), y: c.y + ring.y * Math.sin(angle) }];
      }),
    );

    const cost = (p: Project, s: Point) => {
      const b = box(p, s, c.y);
      let sum = 0;
      if (b.l < 4 || b.t < 4 || b.r > W - 4 || b.b > H - 4) sum += 10000;
      if (boxToPoint(b, c) < focusR + 14) sum += 10000;
      sum += 500 * (Math.hypot((s.x - c.x) / ring.x, (s.y - c.y) / ring.y) - 1) ** 2;
      for (const t of outer) {
        if (boxToPoint(b, t.to) < t.to.r + 20) sum += 10000;
        if (p.themes.includes(t.key)) {
          sum += 0.4 * dist(s, t.to);
          for (const o of outer) if (o !== t && crosses(s, t.to, { l: o.to.x - 45, r: o.to.x + 45, t: o.to.y - 45, b: o.to.y + 45 })) sum += 300;
        }
      }
      for (const o of mine) {
        if (o === p) continue;
        const os = at.get(o)!;
        const ob = box(o, os, c.y);
        if (overlap(b, ob, 14)) sum += 10000;
        sum += 12000 / (dist(s, os) + 1);
        if (crosses(c, s, ob)) sum += 400;
        if (crosses(c, os, b)) sum += 400;
        for (const t of outer) {
          if (p.themes.includes(t.key) && crosses(s, t.to, ob)) sum += 250;
          if (o.themes.includes(t.key) && crosses(os, t.to, b)) sum += 250;
        }
      }
      return sum;
    };
    for (let round = 0; round < 8; round++) {
      let moved = false;
      for (const p of mine) {
        let best = at.get(p)!;
        let bestCost = cost(p, best);
        for (const s of spots) {
          const k = cost(p, s);
          if (k < bestCost - 0.01) { best = s; bestCost = k; moved = true; }
        }
        at.set(p, best);
      }
      if (!moved) break;
    }
    for (const p of mine) {
      const s = at.get(p)!;
      const r = radius(p);
      p.to = { ...s, r, labelY: (s.y < c.y ? -1 : 1) * (r + LABEL_GAP + p.h / 2), show: 1 };
    }
  }

  function draw() {
    for (const { el, now } of themes) {
      el.style.transform = `translate(${now.x - FOCUS_R}px, ${now.y - FOCUS_R}px) scale(${now.r / FOCUS_R})`;
    }
    for (const { el, dot, label, now } of projects) {
      el.style.transform = `translate(${now.x}px, ${now.y}px)`;
      dot.style.transform = `scale(${now.r / DOT_R})`;
      label.style.transform = `translate(-50%, -50%) translateY(${now.labelY}px)`;
      label.style.opacity = String(now.show);
    }
    for (const { p, theme, line } of links) {
      line.setAttribute('x1', String(p.now.x));
      line.setAttribute('y1', String(p.now.y));
      line.setAttribute('x2', String(theme.now.x));
      line.setAttribute('y2', String(theme.now.y));
      line.style.opacity = String(p.now.show);
    }
  }

  function moveTo(animate: boolean) {
    cancelAnimationFrame(frame);
    const all = [...themes, ...projects] as { now: Record<string, number>; from: Record<string, number>; to: Record<string, number> }[];
    for (const n of all) n.from = { ...n.now };
    const start = performance.now();
    const step = (time: number) => {
      const t = animate ? Math.min(1, Math.max(0, (time - start) / ZOOM_MS)) : 1;
      const k = ease(t);
      for (const n of all) for (const key in n.to) n.now[key] = n.from[key] + (n.to[key] - n.from[key]) * k;
      draw();
      if (t < 1) frame = requestAnimationFrame(step);
    };
    step(start);
  }

  function showCaption(p?: Project) {
    caption.textContent = p ? p.el.dataset.summary! : focus.el.dataset.caption!;
    root.classList.toggle('has-hover', !!p);
    for (const q of projects) q.el.classList.toggle('lit', q === p);
    for (const l of links) l.line.classList.toggle('lit', l.p === p);
  }

  function setFocus(theme: (typeof themes)[number], animate: boolean) {
    focus = theme;
    for (const t of themes) t.el.setAttribute('aria-pressed', String(t === focus));
    for (const p of projects) {
      const inFocus = p.themes.includes(focus.key);
      p.el.classList.toggle('in-focus', inFocus);
      p.el.tabIndex = inFocus ? 0 : -1;
      p.el.setAttribute('aria-hidden', String(!inFocus));
    }
    for (const l of links) l.line.classList.toggle('main', l.theme === focus);
    showCaption();
    layout();
    moveTo(animate);
  }

  function measure() {
    for (const p of projects) {
      p.w = p.label.offsetWidth;
      p.h = p.label.offsetHeight;
    }
  }

  for (const t of themes) {
    t.el.addEventListener('click', () => { if (t !== focus) setFocus(t, !reduceMotion.matches); });
  }
  for (const p of projects) {
    p.el.addEventListener('pointerenter', () => showCaption(p));
    p.el.addEventListener('focus', () => showCaption(p));
    p.el.addEventListener('click', () => showCaption(p)); // keeps the summary up after a tap
    p.el.addEventListener('pointerleave', () => showCaption());
    p.el.addEventListener('blur', () => showCaption());
  }

  root.classList.add('ready');
  let size = '';
  new ResizeObserver(() => {
    const next = `${root.clientWidth}x${root.clientHeight}`;
    if (!root.clientWidth || next === size) return;
    size = next;
    measure();
    setFocus(focus, false);
  }).observe(root);
  // Web fonts (Korean pages) can arrive after the first layout and change the size of the titles.
  document.fonts.addEventListener('loadingdone', () => {
    if (!root.clientWidth) return;
    measure();
    setFocus(focus, false);
  });
}
