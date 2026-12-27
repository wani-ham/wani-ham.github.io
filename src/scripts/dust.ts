// The dust network. Every node is a cluster of particles; opening a node flies into it
// and rebuilds the dust around that node and whatever it is linked to.

type Node = { label: string; main: boolean; tier?: number; page?: string; near: number[] };
// Project clusters follow their tier; every other node is the middle size.
const GRAINS: Record<number, number> = { 1: 2, 2: 1, 3: 0.45 };
const WIDTH: Record<number, number> = { 1: 1.5, 2: 1, 3: 0.62 };
const COUNT = 3000;
const FLIGHT = 1300; // ms
const CAMERA = 3.4;
const LOOSE = -1; // particle that belongs to no cluster

const ease = (t: number) => t * t * (3 - 2 * t);
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
/** Repeatable random numbers, so a cluster opens in the same shape every time. */
const seeded = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const spread = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;

export function start(section: HTMLElement) {
  const graph: Node[] = JSON.parse(section.dataset.graph!);
  const canvas = section.querySelector('canvas')!;
  const ctx = canvas.getContext('2d')!;
  const back = section.querySelector<HTMLButtonElement>('.dust-back')!;
  const notes = [...section.querySelectorAll('article')];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  let W = 0, H = 0, unit = 1, wide = 1;
  let open = 0; // node in the centre; 0 is Taewan
  let view: number[] = []; // nodes on screen, centre first
  let ry = 0.4, rx = 0.12, turned = false;
  let hot = -1, focused = -1;
  let mx = -1e4, my = -1e4;
  let flight = 1, gather = 0;
  let rush = 0; // how strongly the old dust streams past the camera during a flight
  const target = [0, 0, 0]; // where the opened cluster was when the flight began
  let color = '', dirty = true, visible = false, last = 0;

  /* ---- Positions: nodes and particles both fly from `a` to `b` ---- */
  const body = (n: number) => ({ a: new Float32Array(n * 3), b: new Float32Array(n * 3), now: new Float32Array(n * 3) });
  const N = body(graph.length);
  const P = body(COUNT);
  const scatter = new Float32Array(COUNT * 3);
  const owner = new Int16Array(COUNT).fill(LOOSE);
  const delay = Float32Array.from({ length: COUNT }, () => Math.random() * 0.35);
  const grain = Float32Array.from({ length: COUNT }, () => 0.9 + Math.random() * 1.4);

  const shell = (out: Float32Array, i: number, r: number) => {
    const y = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2, q = Math.sqrt(1 - y * y);
    out.set([Math.cos(a) * q * r * Math.max(1, wide), y * r, Math.sin(a) * q * r], i * 3);
  };

  type Spot = [number, number, number];
  const TURN = Math.PI * 2;

  function placeNodes() {
    N.b.set([0, 0, 0], open * 3);
    const spots = open ? scatterFlat() : scatterRound();
    view.slice(1).forEach((id, i) => N.b.set(spots[i], id * 3));
  }

  /** Smallest gap in pixels between boxes [left, top, right, bottom]; negative when two overlap. */
  function clearance(boxes: number[][]) {
    let least = Infinity;
    boxes.forEach((p, i) => {
      for (const q of boxes.slice(i + 1)) least = Math.min(least, Math.max(p[0] - q[2], q[0] - p[2], p[1] - q[3], q[1] - p[3]));
    });
    return least;
  }

  /** Open cluster: uneven angles and distances, facing the visitor at one depth so size shows only the tier. */
  function scatterFlat(): Spot[] {
    const around = view.slice(1), n = around.length;
    const box = (id: number, x: number, y: number) => {
      const [w, h] = sizes[id];
      const left = clamp(x - w / 2, 4, W - w - 4);
      return id === open ? [left, y - h / 2, left + w, y + h / 2] : [left, y - 16, left + w, y + 14 + h];
    };
    const fixed = [box(open, W / 2, H / 2), [back.offsetLeft, back.offsetTop, back.offsetLeft + back.offsetWidth, back.offsetTop + back.offsetHeight]];
    let best: Spot[] = [], room = -Infinity;
    // Try loose shapes first and tidier ones later; keep the first with enough room for every name.
    for (let k = 0; k < 240 && room < 12; k++) {
      const random = seeded(open * 1000 + k), loose = 1 - (k / 240) * 0.7;
      const start = random() * TURN;
      const angles = n === 2
        ? [start, start + (1.5 + random() * 0.8) * (random() < 0.5 ? 1 : -1)]
        : around.map((_, i) => start + ((i + (random() - 0.5) * 0.95 * loose) / n) * TURN);
      const spots = angles.map((a): Spot => {
        const r = 1.08 - random() * 0.45 * loose;
        return [Math.cos(a) * wide * r, Math.sin(a) * 0.95 * r, 0];
      });
      // With few nodes, two on opposite sides would read as one straight line: keep a bend of at least 25 degrees.
      const straight = n <= 4 && spots.some((p, i) => spots.slice(i + 1).some((q) =>
        (p[0] * q[0] + p[1] * q[1]) / (Math.hypot(p[0], p[1]) * Math.hypot(q[0], q[1])) < -0.906));
      if (straight) continue;
      const gap = clearance([...fixed, ...spots.map((p, i) => box(around[i], W / 2 + p[0] * unit, H / 2 + p[1] * unit))]);
      if (gap > room) { room = gap; best = spots; }
    }
    return best;
  }

  /** First view: an uneven cloud in the round, starting at the angle that leaves the most room between names. */
  let cloud: Spot[] = [];
  function scatterRound(): Spot[] {
    if (cloud.length) return cloud;
    const n = view.length - 1;
    let room = -Infinity, angle = ry;
    for (let k = 0; k < 30; k++) {
      const random = seeded(k + 1);
      const spots = view.slice(1).map((_, i): Spot => {
        const y = clamp(1 - (2 * (i + 0.5 + (random() - 0.5) * 0.9)) / n, -0.96, 0.96), q = Math.sqrt(1 - y * y);
        const a = i * 2.4 + (random() - 0.5) * 1.3, r = 1.12 - random() * 0.5;
        return [Math.cos(a) * q * wide * r, y * r, Math.sin(a) * q * wide * r];
      });
      for (let a = 0; a < TURN; a += 0.1) {
        cosY = Math.cos(a); sinY = Math.sin(a); cosX = Math.cos(rx); sinX = Math.sin(rx);
        const gap = clearance([[0, 0, 0] as Spot, ...spots].map((p, i) => {
          project(...p);
          const [w, h] = sizes[view[i]], left = clamp(out[0] - w / 2, 4, W - w - 4), top = i ? out[1] + 10 * out[2] : out[1] - h / 2;
          return [left, top, left + w, top + h];
        }));
        if (gap > room) { room = gap; cloud = spots; angle = a; }
      }
    }
    ry = angle;
    return cloud;
  }

  function placeDust(instant: boolean) {
    const centre = view[0], around = view.slice(1);
    // How many particles each cluster gets; the rest become threads and loose dust.
    const grains = (id: number) => GRAINS[graph[id].tier ?? 2];
    const width = (id: number) => WIDTH[graph[id].tier ?? 2];
    const share = Math.min(190, 1500 / around.reduce((sum, id) => sum + grains(id), 0));
    const quota = new Map<number, number>([[centre, open ? Math.round(520 * Math.sqrt(grains(centre))) : 420]]);
    around.forEach((id) => quota.set(id, Math.round(share * grains(id))));
    const next = new Int16Array(COUNT).fill(LOOSE);
    const pool: number[] = [], rest: number[] = [];
    for (let i = 0; i < COUNT; i++) {
      const left = quota.get(owner[i]) ?? 0;
      if (left > 0) { next[i] = owner[i]; quota.set(owner[i], left - 1); }
      else (owner[i] === centre ? pool : rest).push(i); // the opened cluster feeds the new ones first
    }
    const free = [...pool, ...rest];
    for (const [id, left] of quota) for (let k = 0; k < left; k++) next[free.pop()!] = id;

    const threads: [number, number][] = around.map((id) => [centre, id]);
    if (!open) around.forEach((a) => graph[a].near.forEach((b) => { if (b > a && around.includes(b)) threads.push([a, b]); }));
    const p = N.b;
    const size = open ? 0.13 : 0.14;
    for (let i = 0; i < COUNT; i++) {
      const id = next[i];
      if (id !== LOOSE) {
        const s = id === centre ? 0.25 * Math.sqrt(width(id)) : size * width(id);
        for (let k = 0; k < 3; k++) P.b[i * 3 + k] = p[id * 3 + k] + spread() * s;
      }
    }
    free.forEach((i, n) => {
      if (n < 850) {
        const [a, b] = threads[n % threads.length], t = Math.random();
        next[i] = b;
        for (let k = 0; k < 3; k++) P.b[i * 3 + k] = p[a * 3 + k] + (p[b * 3 + k] - p[a * 3 + k]) * t + spread() * 0.02;
      } else shell(P.b, i, open ? 1.5 + Math.random() * 1.3 : 1.2 + Math.random() * 0.8);
    });
    owner.set(next);
    if (instant) { P.now.set(P.b); P.a.set(P.b); }
  }

  /* ---- Names: real buttons, so they work by keyboard and screen reader ---- */
  const holder = section.querySelector('.dust-labels')!;
  const labels = graph.map((n, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    if (n.page) b.setAttribute('role', 'link');
    b.textContent = n.label;
    b.hidden = true;
    if (n.tier) b.dataset.tier = String(n.tier);
    b.onclick = () => show(i);
    b.onpointerenter = () => { hot = i; dirty = true; };
    b.onpointerleave = () => { hot = -1; dirty = true; };
    b.onfocus = () => { if (b.matches(':focus-visible')) focused = i; dirty = true; };
    b.onblur = () => { focused = -1; dirty = true; };
    holder.append(b);
    return b;
  });
  let sizes: [number, number][] = [];
  const measure = () => { sizes = labels.map((b) => [b.offsetWidth, b.offsetHeight]); };

  function show(id: number, instant = false) {
    if (id === open && view.length) return;
    const { page } = graph[id];
    if (page) { location.assign(page); return; }
    const from = open;
    P.a.set(P.now);
    N.a.set(N.now);
    const before = new Set(view);
    open = id;
    view = [id, ...graph[id].near.filter((j) => id !== 0 || graph[j].main)];
    // Decide keyboard focus before the pressed button disappears.
    const active = document.activeElement;
    const lost = active === back ? id === 0 : labels.some((b, j) => b === active && !view.includes(j));
    labels.forEach((b, j) => {
      b.hidden = !view.includes(j);
      b.classList.toggle('centre', j === id);
      if (j === id) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
    back.hidden = id === 0;
    if (lost) labels[view.includes(from) ? from : id].focus({ preventScroll: true });
    measure();
    placeNodes();
    const seen = before.has(id) ? id : from;
    for (let k = 0; k < 3; k++) target[k] = N.now[seen * 3 + k];
    rush = id ? 2.2 : -0.5;
    // Names that were not on screen start inside the cluster that opens.
    for (const j of view) if (!before.has(j)) {
      N.a.set(N.now.subarray(seen * 3, seen * 3 + 3), j * 3);
    }
    placeDust(instant);
    flight = instant || calm.matches ? 1 : 0;
    turned = false;
    hot = -1;
    if (id && Math.abs(ry) > Math.PI) ry -= Math.round(ry / (2 * Math.PI)) * 2 * Math.PI;

    notes.forEach((n, j) => n.classList.toggle('open', j === id));
    dirty = true;
  }

  /* ---- Drawing ---- */
  let cosY = 1, sinY = 0, cosX = 1, sinX = 0;
  const out = [0, 0, 0];
  function project(x: number, y: number, z: number) {
    const x1 = x * cosY - z * sinY, z1 = x * sinY + z * cosY;
    const y1 = y * cosX - z1 * sinX, depth = CAMERA + y * sinX + z1 * cosX;
    const k = depth > 0.35 ? CAMERA / depth : 0; // 0: behind the camera
    out[0] = W / 2 + x1 * k * unit;
    out[1] = H / 2 + y1 * k * unit;
    out[2] = k;
  }
  const spots = graph.map(() => [0, 0, 1]);

  function frame(now: number) {
    if (!visible) return;
    requestAnimationFrame(frame);
    const dt = Math.min(50, now - last);
    last = now;
    const still = calm.matches;
    if (still && !dirty) return;
    dirty = false;

    // Scrolling towards the section gathers the scattered dust.
    const goal = still ? 1 : clamp((innerHeight - canvas.getBoundingClientRect().top) / (innerHeight * 0.75), 0, 1);
    gather += (goal - gather) * (still ? 1 : 1 - Math.exp(-dt / 160));
    flight = Math.min(1, flight + dt / FLIGHT);
    const lit = hot >= 0 ? hot : focused;
    if (!still && !drag) {
      if (open && !turned) {
        const settle = 1 - Math.exp(-dt / 350);
        ry += (Math.sin(now * 0.0003) * 0.1 - ry) * settle;
        rx += (0.05 - rx) * settle;
      } else if (!open && lit < 0) ry += dt * 0.00006;
    } else if (still && open && !turned) { ry = 0; rx = 0; }
    cosY = Math.cos(ry); sinY = Math.sin(ry); cosX = Math.cos(rx); sinX = Math.sin(rx);

    const kNode = ease(flight);
    for (const id of view) {
      for (let k = id * 3; k < id * 3 + 3; k++) N.now[k] = N.a[k] + (N.b[k] - N.a[k]) * kNode;
      project(N.now[id * 3], N.now[id * 3 + 1], N.now[id * 3 + 2]);
      spots[id] = [out[0], out[1], out[2]];
    }
    const related = lit >= 0 && lit !== open ? new Set([lit, open, ...graph[lit].near]) : null;

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = color;
    for (let i = 0; i < COUNT; i++) {
      const j = i * 3, d = delay[i];
      const t = ease(clamp((flight * 1.35 - d), 0, 1));
      const g = ease(clamp(gather * 1.35 - d, 0, 1));
      const sway = still ? 0 : Math.sin(now * 0.0004 + d * 60) * 0.012;
      const push = flight < 1 ? rush * Math.sin(Math.PI * t) * (1 - t) : 0;
      for (let k = 0; k < 3; k++) P.now[j + k] = P.a[j + k] + (P.b[j + k] - P.a[j + k]) * t + (P.a[j + k] - target[k]) * push;
      const mix = (k: number) => scatter[k] + (P.now[k] - scatter[k]) * g + sway;
      project(mix(j), mix(j + 1), mix(j + 2));
      if (!out[2]) continue;
      let x = out[0], y = out[1];
      const dx = x - mx, dy = y - my, dist = Math.hypot(dx, dy);
      if (!still && dist < 60 && dist > 0) { const f = ((60 - dist) * 0.3) / dist; x += dx * f; y += dy * f; }
      const o = owner[i];
      let alpha = clamp((out[2] - 0.6) * 1.25, 0.12, 1);
      if (o === LOOSE) alpha *= 0.45;
      if (related && !related.has(o)) alpha *= 0.25;
      ctx.globalAlpha = alpha;
      const r = grain[i] * Math.min(out[2], 2.2);
      if (r < 1.5) ctx.fillRect(x, y, r, r);
      else { ctx.beginPath(); ctx.arc(x, y, r * 0.58, 0, 7); ctx.fill(); }
    }
    ctx.globalAlpha = 1;
    placeLabels(related, clamp((gather - 0.6) / 0.35, 0, 1), lit);
  }

  function placeLabels(related: Set<number> | null, shown: number, lit: number) {
    // Front names win; one that would overlap them fades until it has room.
    const rank = (i: number) => (i === lit ? 9 : i === open ? 8 : spots[i][2]);
    const taken: number[][] = [];
    const landed = clamp((flight - 0.6) / 0.3, 0, 1); // names appear once the flight is nearly over
    for (const i of [...view].sort((a, b) => rank(b) - rank(a))) {
      const [w, h] = sizes[i];
      const x = clamp(spots[i][0] - w / 2, 4, W - w - 4);
      const y = clamp(i === open ? spots[i][1] - h / 2 : spots[i][1] + 10 * WIDTH[graph[i].tier ?? 2] * spots[i][2], 0, H - h);
      const box = [x, y, x + w, y + h];
      const clash = flight === 1 && taken.some((b) => box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1]);
      if (!clash) taken.push(box);
      const el = labels[i];
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      const dim = related && !related.has(i) ? 0.35 : 1;
      el.style.opacity = String(clash ? 0 : +(shown * dim * (i === open ? 1 : landed)).toFixed(2));
      el.style.pointerEvents = clash || shown < 0.5 ? 'none' : '';
    }
  }

  /* ---- Pointer: drag turns the dust, a click opens the nearest cluster ---- */
  let drag: { x: number; y: number; moved: number } | null = null;
  const nearest = () => {
    if (gather < 0.6) return -1;
    let best = -1, reach = 46;
    for (const i of view) {
      const d = Math.hypot(spots[i][0] - mx, spots[i][1] - my);
      if (d < reach) { reach = d; best = i; }
    }
    return best;
  };
  const track = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    mx = e.clientX - r.left;
    my = e.clientY - r.top;
  };
  const leave = () => { mx = my = -1e4; hot = -1; dirty = true; };
  canvas.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    track(e);
    drag = { x: mx, y: my, moved: 0 };
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    track(e);
    if (drag) {
      drag.moved += Math.hypot(mx - drag.x, my - drag.y);
      if (drag.moved > 6) {
        ry -= (mx - drag.x) * 0.006;
        rx = clamp(rx + (my - drag.y) * 0.004, -0.8, 0.8);
        turned = true;
      }
      drag.x = mx; drag.y = my;
    } else hot = nearest();
    canvas.style.cursor = drag && drag.moved > 6 ? 'grabbing' : hot >= 0 && hot !== open ? 'pointer' : 'grab';
    dirty = true;
  });
  canvas.addEventListener('pointerup', (e) => {
    const hit = drag && drag.moved <= 6 ? nearest() : -1;
    drag = null;
    if (hit >= 0) show(hit);
    if (e.pointerType !== 'mouse') leave();
  });
  canvas.addEventListener('pointercancel', () => { drag = null; leave(); });
  canvas.addEventListener('pointerleave', leave);
  back.onclick = () => show(0);
  section.addEventListener('keydown', (e) => { if (e.key === 'Escape' && open) show(0); });

  /* ---- Size, colour and pausing off screen ---- */
  const recolor = () => { color = getComputedStyle(canvas).color; dirty = true; };
  new MutationObserver(recolor).observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode'] });

  function resize() {
    if (canvas.clientWidth === W && canvas.clientHeight === H) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    unit = H * 0.36;
    wide = clamp((W * 0.36) / unit, 0.5, 1.5);
    for (let i = 0; i < COUNT; i++) shell(scatter, i, 0.6 + Math.random() * 1.6);
    cloud = [];
    if (!view.length) show(0, true);
    else { measure(); placeNodes(); }
    placeDust(true);
    N.a.set(N.b);
    N.now.set(N.b);
    flight = 1;
    dirty = true;
  }
  recolor();
  new ResizeObserver(resize).observe(canvas);
  resize();
  // Lay out again if the fonts were still loading, because the names change width.
  if (document.fonts.status !== 'loaded') document.fonts.ready.then(() => { W = 0; resize(); });
  calm.addEventListener('change', () => { dirty = true; });
  new IntersectionObserver(([e]) => {
    const was = visible;
    visible = e.isIntersecting;
    if (visible && !was) { last = performance.now(); dirty = true; requestAnimationFrame(frame); }
  }).observe(canvas);
}
