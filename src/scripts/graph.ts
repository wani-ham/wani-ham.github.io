import {
  forceCollide,
  forceLink,
  forceManyBody,
  forceSimulation,
  forceX,
  forceY,
  type SimulationLinkDatum,
  type SimulationNodeDatum,
} from 'd3-force';

type Kind = 'project' | 'theme' | 'method' | 'institution';

interface N extends SimulationNodeDatum {
  id: string;
  kind: Kind;
  label: string;
  date: number;
  href?: string;
  summary?: string;
  meta?: string;
  el?: SVGGElement;
  labelW?: number;
}
interface L extends SimulationLinkDatum<N> {
  source: string | N;
  target: string | N;
  kind: string;
  el?: SVGLineElement;
}
interface Payload {
  nodes: N[];
  links: L[];
  lang: string;
  i18n: { open: string; connected: string; kinds: Record<Kind, string> };
}

const SVGNS = 'http://www.w3.org/2000/svg';
const RADIUS: Record<Kind, number> = { project: 9, theme: 15, method: 5.5, institution: 8 };
const DISTANCE: Record<string, number> = { about: 95, uses: 70, at: 100, ledTo: 120, partOf: 70 };

// Half-height of a label line, and the clear space kept around each dot + label.
const LABEL_HALF = 8;
const GAP_X = 10;
const GAP_Y = 5;

const idOf = (end: string | N) => (typeof end === 'string' ? end : end.id);

export function initMap() {
  const dataEl = document.getElementById('graph-data');
  const svg = document.getElementById('map') as SVGSVGElement | null;
  if (!dataEl || !svg) return;
  const data: Payload = JSON.parse(dataEl.textContent ?? '{}');
  const stage = svg.parentElement as HTMLElement;
  const panel = document.getElementById('map-panel') as HTMLElement;
  const yearEl = stage.querySelector('.map-year') as HTMLElement;
  const hintHTML = panel.innerHTML;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const nodes: N[] = data.nodes.map((n) => ({ ...n }));
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const links: L[] = data.links
    .filter((l) => byId.has(idOf(l.source)) && byId.has(idOf(l.target)))
    .map((l) => ({ ...l }));
  const neighbours = new Map<string, Set<string>>();
  for (const n of nodes) neighbours.set(n.id, new Set());
  for (const l of links) {
    neighbours.get(idOf(l.source))!.add(idOf(l.target));
    neighbours.get(idOf(l.target))!.add(idOf(l.source));
  }

  // Layers
  svg.replaceChildren();
  const gLinks = document.createElementNS(SVGNS, 'g');
  const gNodes = document.createElementNS(SVGNS, 'g');
  svg.append(gLinks, gNodes);

  let width = 800;
  let height = 600;
  function resize() {
    const r = svg!.getBoundingClientRect();
    width = Math.max(320, r.width);
    height = Math.max(320, r.height);
    svg!.setAttribute('viewBox', `${-width / 2} ${-height / 2} ${width} ${height}`);
  }
  resize();

  let shownNodes: N[] = [];
  let shownLinks: L[] = [];
  const shown = new Set<string>();

  const linkForce = forceLink<N, L>([])
    .id((d) => d.id)
    .distance((l) => DISTANCE[l.kind] ?? 70);
  const sim = forceSimulation<N>([])
    .force('link', linkForce)
    .force('charge', forceManyBody<N>().strength((d) => (d.kind === 'theme' ? -520 : d.kind === 'method' ? -140 : -260)).distanceMax(420))
    .force('collide', forceCollide<N>((d) => RADIUS[d.kind] + (d.kind === 'method' ? 10 : 18)).strength(0.9))
    .force('x', forceX<N>(-60).strength(0.035))
    .force('y', forceY<N>(16).strength(0.045))
    .alphaDecay(0.03)
    .on('tick', () => { separate(); render(); })
    .on('end', () => settle());

  function clampToStage(n: N) {
    const right = width / 2 - RADIUS[n.kind] - 8 - (n.labelW ?? 0);
    n.x = Math.max(-width / 2 + 24, Math.min(right, n.x ?? 0));
    n.y = Math.max(-height / 2 + 56, Math.min(height / 2 - 24, n.y ?? 0));
  }

  /** Push apart nodes whose boxes (dot + label) overlap. The collide force only knows about the dots.
   *  Returns true while some overlap is left. */
  function separate(): boolean {
    let crowded = false;
    const halfH = (n: N) => Math.max(RADIUS[n.kind], LABEL_HALF);
    for (let pass = 0; pass < 4; pass++) {
      crowded = false;
      for (let i = 0; i < shownNodes.length; i++) {
        const a = shownNodes[i];
        for (let j = i + 1; j < shownNodes.length; j++) {
          const b = shownNodes[j];
          const ra = RADIUS[a.kind];
          const rb = RADIUS[b.kind];
          const wa = 2 * ra + 5 + (a.labelW ?? 0);
          const wb = 2 * rb + 5 + (b.labelW ?? 0);
          const dx = b.x! - rb + wb / 2 - (a.x! - ra + wa / 2);
          const dy = b.y! - a.y!;
          const overX = (wa + wb) / 2 + GAP_X - Math.abs(dx);
          const overY = halfH(a) + halfH(b) + GAP_Y - Math.abs(dy);
          if (overX <= 0 || overY <= 0) continue;
          if (overX > 1 && overY > 1) crowded = true;
          // Move along the shorter way out, a fraction at a time so it stays smooth.
          const axis = overX < overY ? 'x' : 'y';
          const push = 0.3 * (axis === 'x' ? overX * (dx < 0 ? -1 : 1) : overY * (dy < 0 ? -1 : 1));
          const aHeld = a.fx != null;
          const bHeld = b.fx != null;
          if (!aHeld) a[axis]! -= bHeld ? push : push / 2;
          if (!bHeld) b[axis]! += aHeld ? push : push / 2;
        }
      }
      shownNodes.forEach(clampToStage);
    }
    return crowded;
  }

  /** Once the forces have cooled, keep separating until no label is covered. */
  function settle(framesLeft = 240) {
    if (sim.alpha() >= sim.alphaMin()) return; // restarted meanwhile
    const crowded = separate();
    render();
    if (crowded && framesLeft > 0) requestAnimationFrame(() => settle(framesLeft - 1));
  }

  function render() {
    for (const n of shownNodes) {
      n.el!.setAttribute('transform', `translate(${n.x!.toFixed(1)},${n.y!.toFixed(1)})`);
    }
    for (const l of shownLinks) {
      const s = l.source as N;
      const t = l.target as N;
      l.el!.setAttribute('x1', String(s.x));
      l.el!.setAttribute('y1', String(s.y));
      l.el!.setAttribute('x2', String(t.x));
      l.el!.setAttribute('y2', String(t.y));
    }
  }

  function makeNodeEl(n: N): SVGGElement {
    const g = document.createElementNS(SVGNS, 'g');
    g.setAttribute('class', `node node-${n.kind} enter`);
    g.dataset.id = n.id;
    const r = RADIUS[n.kind];
    let shape: SVGElement;
    if (n.kind === 'institution') {
      shape = document.createElementNS(SVGNS, 'rect');
      shape.setAttribute('x', String(-r));
      shape.setAttribute('y', String(-r));
      shape.setAttribute('width', String(2 * r));
      shape.setAttribute('height', String(2 * r));
      shape.setAttribute('rx', '2.5');
    } else {
      shape = document.createElementNS(SVGNS, 'circle');
      shape.setAttribute('r', String(r));
    }
    shape.setAttribute('class', 'shape');
    const text = document.createElementNS(SVGNS, 'text');
    text.setAttribute('x', String(r + 5));
    text.setAttribute('dy', '0.35em');
    text.textContent = n.label;
    g.append(shape, text);
    g.setAttribute('tabindex', '0');
    g.setAttribute('role', 'button');
    g.setAttribute('aria-label', `${data.i18n.kinds[n.kind]}: ${n.label}`);

    g.addEventListener('pointerenter', () => { if (!selected) highlight(n); });
    g.addEventListener('pointerleave', () => { if (!selected) highlight(null); });
    g.addEventListener('focus', () => { if (!selected) highlight(n); });
    g.addEventListener('blur', () => { if (!selected) highlight(null); });
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(n); }
      if (e.key === 'Escape') select(null);
    });
    enableDrag(g, n);
    return g;
  }

  function makeLinkEl(l: L): SVGLineElement {
    const line = document.createElementNS(SVGNS, 'line');
    line.setAttribute('class', `link link-${l.kind} enter`);
    return line;
  }

  function addNode(n: N) {
    if (shown.has(n.id)) return;
    const anchor = [...neighbours.get(n.id)!].map((id) => byId.get(id)!).find((m) => shown.has(m.id));
    const jitter = () => (Math.random() - 0.5) * 40;
    n.x = (anchor?.x ?? 0) + jitter();
    n.y = (anchor?.y ?? 0) + jitter();
    n.vx = 0;
    n.vy = 0;
    n.el = makeNodeEl(n);
    gNodes.append(n.el);
    n.labelW = (n.el.querySelector('text') as SVGTextElement).getComputedTextLength() + 6;
    shown.add(n.id);
    shownNodes.push(n);
    for (const l of links) {
      const s = idOf(l.source);
      const t = idOf(l.target);
      if ((s === n.id && shown.has(t)) || (t === n.id && shown.has(s))) {
        l.source = s;
        l.target = t;
        l.el = makeLinkEl(l);
        gLinks.append(l.el);
        shownLinks.push(l);
      }
    }
    sim.nodes(shownNodes);
    linkForce.links(shownLinks);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      n.el?.classList.remove('enter');
      gLinks.querySelectorAll('.enter').forEach((e) => e.classList.remove('enter'));
    }));
    if (selected) highlight(selected);
  }

  /* ---------- Highlight & selection ---------- */
  let selected: N | null = null;

  function highlight(n: N | null) {
    svg!.classList.toggle('has-focus', !!n);
    const lit = n ? new Set([n.id, ...neighbours.get(n.id)!]) : new Set<string>();
    for (const m of shownNodes) m.el!.classList.toggle('lit', lit.has(m.id));
    for (const l of shownLinks) {
      const on = !!n && (idOf(l.source) === n.id || idOf(l.target) === n.id);
      l.el!.classList.toggle('lit', on);
    }
    for (const m of shownNodes) m.el!.classList.toggle('selected', !!selected && m.id === selected.id);
  }

  function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  function select(n: N | null) {
    selected = n;
    highlight(n);
    if (!n) {
      panel.innerHTML = hintHTML;
      return;
    }
    panel.replaceChildren();
    panel.append(el('p', 'panel-kind', data.i18n.kinds[n.kind]));
    panel.append(el('h2', 'panel-title', n.label));
    if (n.meta) panel.append(el('p', 'panel-meta', n.meta));
    if (n.summary) panel.append(el('p', 'panel-summary', n.summary));

    const connected = [...neighbours.get(n.id)!].map((id) => byId.get(id)!);
    const projectsConnected = connected.filter((m) => m.kind === 'project');
    const others = connected.filter((m) => m.kind !== 'project');

    if (n.kind === 'project') {
      if (others.length) {
        const tags = el('p', 'panel-tags');
        others.forEach((m) => tags.append(el('span', `tag tag-${m.kind}`, m.label)));
        panel.append(tags);
      }
      if (n.href) {
        const a = el('a', 'button', `${data.i18n.open} →`) as HTMLAnchorElement;
        a.href = n.href;
        panel.append(a);
      }
    }
    if (n.kind !== 'project' || projectsConnected.length) {
      const list = projectsConnected;
      if (list.length) {
        panel.append(el('p', 'panel-sub', data.i18n.connected));
        const ul = el('ul', 'panel-list');
        list.forEach((m) => {
          const li = el('li');
          const a = el('a', undefined, m.label) as HTMLAnchorElement;
          a.href = m.href ?? '#';
          li.append(a);
          ul.append(li);
        });
        panel.append(ul);
      }
      if (n.kind === 'institution') {
        const inst = others.filter((m) => m.kind === 'institution');
        if (inst.length) {
          const tags = el('p', 'panel-tags');
          inst.forEach((m) => tags.append(el('span', 'tag tag-institution', m.label)));
          panel.append(tags);
        }
      }
    }
  }

  /* ---------- Drag (click = no movement) ---------- */
  function toSvg(e: PointerEvent) {
    const pt = svg!.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    return pt.matrixTransform(svg!.getScreenCTM()!.inverse());
  }
  function enableDrag(g: SVGGElement, n: N) {
    let start: { x: number; y: number } | null = null;
    let moved = false;
    g.addEventListener('pointerdown', (e) => {
      start = { x: e.clientX, y: e.clientY };
      moved = false;
      g.setPointerCapture(e.pointerId);
    });
    g.addEventListener('pointermove', (e) => {
      if (!start) return;
      if (!moved && Math.hypot(e.clientX - start.x, e.clientY - start.y) < 4) return;
      moved = true;
      const p = toSvg(e);
      n.fx = p.x;
      n.fy = p.y;
      sim.alphaTarget(0.2).restart();
    });
    g.addEventListener('pointerup', (e) => {
      g.releasePointerCapture(e.pointerId);
      if (moved) {
        n.fx = null;
        n.fy = null;
        sim.alphaTarget(0);
      } else {
        select(selected?.id === n.id ? null : n);
      }
      start = null;
      e.stopPropagation();
    });
  }
  svg.addEventListener('pointerup', (e) => {
    if (e.target === svg) select(null);
  });

  /* ---------- Build-up animation ---------- */
  let timer: number | null = null;
  let next = 0;

  function clear() {
    if (timer) clearInterval(timer);
    timer = null;
    next = 0;
    shownNodes = [];
    shownLinks = [];
    shown.clear();
    gNodes.replaceChildren();
    gLinks.replaceChildren();
    for (const l of links) { l.source = idOf(l.source); l.target = idOf(l.target); }
    sim.nodes([]);
    linkForce.links([]);
    select(null);
  }

  function finish() {
    if (timer) clearInterval(timer);
    timer = null;
    while (next < nodes.length) addNode(nodes[next++]);
    yearEl.textContent = '';
    sim.alpha(0.6).restart();
  }

  function play() {
    clear();
    if (reduceMotion) {
      while (next < nodes.length) addNode(nodes[next++]);
      sim.stop();
      for (let i = 0; i < 300; i++) { sim.tick(); separate(); }
      for (let i = 0; i < 240 && separate(); i++);
      render();
      return;
    }
    const step = Math.max(110, Math.min(300, 7000 / nodes.length)); // whole run stays under ~7s
    timer = window.setInterval(() => {
      if (next >= nodes.length) {
        clearInterval(timer!);
        timer = null;
        yearEl.textContent = '';
        return;
      }
      const n = nodes[next++];
      addNode(n);
      yearEl.textContent = String(new Date(n.date).getUTCFullYear());
      sim.alpha(Math.max(sim.alpha(), 0.5)).restart();
    }, step);
  }

  document.getElementById('map-replay')?.addEventListener('click', play);
  document.getElementById('map-skip')?.addEventListener('click', finish);
  new ResizeObserver(() => {
    resize();
    sim.alpha(0.3).restart();
  }).observe(stage);

  play();
}
