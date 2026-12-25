import { getCollection, type CollectionEntry } from 'astro:content';
import { experiences, methods, themes } from '../data/profile';
import { defaultLang, localizedHref, type Lang } from '../i18n/ui';

export type Project = {
  slug: string;
  lang: Lang; // language the text is shown in
  translated: boolean; // false when falling back to English
  title: string;
  summary: string;
  date: Date;
  end?: Date;
  status: 'done' | 'ongoing' | 'planned';
  role?: string;
  themes: string[];
  methods: string[];
  institutions: string[];
  ledTo: string[];
  featured: boolean;
  links: { label: string; url: string }[];
  entry: CollectionEntry<'projects'>; // entry whose body is rendered
};

function split(id: string): { lang: string; slug: string } {
  const [lang, ...rest] = id.split('/');
  return { lang, slug: rest.join('/') };
}

const institutionIds = new Set(experiences.map((e) => e.id));

function check(slug: string, field: string, keys: string[], known: (k: string) => boolean) {
  for (const k of keys) {
    if (!known(k)) {
      throw new Error(
        `Project "${slug}": unknown ${field} "${k}". Add it to src/data/profile.ts or fix the spelling.`,
      );
    }
  }
}

let cache: Map<string, Project[]> = new Map();

export async function getProjects(lang: Lang): Promise<Project[]> {
  if (cache.has(lang)) return cache.get(lang)!;
  const all = await getCollection('projects');
  const base = new Map<string, CollectionEntry<'projects'>>();
  const local = new Map<string, CollectionEntry<'projects'>>();
  for (const e of all) {
    const { lang: l, slug } = split(e.id);
    if (l === defaultLang) base.set(slug, e);
    else if (l === lang) local.set(slug, e);
  }

  const projects: Project[] = [];
  for (const [slug, en] of base) {
    const d = en.data;
    if (!d.date) throw new Error(`Project "${slug}": the English file needs a date.`);
    const tr = local.get(slug);
    const themesList = d.themes ?? [];
    const methodsList = d.methods ?? [];
    const instList = d.institutions ?? [];
    check(slug, 'theme', themesList, (k) => k in themes);
    check(slug, 'method', methodsList, (k) => k in methods);
    check(slug, 'institution', instList, (k) => institutionIds.has(k));
    projects.push({
      slug,
      lang: tr ? lang : defaultLang,
      translated: lang === defaultLang || !!tr,
      title: tr?.data.title ?? d.title,
      summary: tr?.data.summary ?? d.summary,
      date: d.date,
      end: d.end,
      status: d.status ?? 'done',
      role: tr?.data.role ?? d.role,
      themes: themesList,
      methods: methodsList,
      institutions: instList,
      ledTo: d.ledTo ?? [],
      featured: d.featured ?? false,
      links: tr?.data.links ?? d.links ?? [],
      entry: tr ?? en,
    });
  }
  for (const p of projects) {
    for (const s of p.ledTo) {
      if (!base.has(s)) throw new Error(`Project "${p.slug}": ledTo points to unknown project "${s}".`);
    }
  }
  projects.sort((a, b) => b.date.getTime() - a.date.getTime());
  cache.set(lang, projects);
  return projects;
}

export async function getSlugs(): Promise<string[]> {
  const all = await getCollection('projects');
  return all.map((e) => split(e.id)).filter((x) => x.lang === defaultLang).map((x) => x.slug);
}

/* ---------------- Graph data for the map ---------------- */
export type GraphNode = {
  id: string;
  kind: 'project' | 'theme' | 'method' | 'institution';
  label: string;
  date: number; // ms, used for the build-up animation
  href?: string;
  summary?: string;
  meta?: string;
};
export type GraphLink = { source: string; target: string; kind: string };

function ym(s: string): number {
  return Date.UTC(Number(s.slice(0, 4)), Number(s.slice(5, 7) || '1') - 1, 1);
}

export function buildGraph(projects: Project[], lang: Lang) {
  const nodes: GraphNode[] = [];
  const links: GraphLink[] = [];
  const firstUse = new Map<string, number>();
  const use = (id: string, t: number) => firstUse.set(id, Math.min(firstUse.get(id) ?? Infinity, t));

  for (const p of projects) {
    const t = p.date.getTime();
    nodes.push({
      id: `p:${p.slug}`,
      kind: 'project',
      label: p.title,
      date: t,
      href: localizedHref(`/projects/${p.slug}/`, lang),
      summary: p.summary,
    });
    for (const k of p.themes) { links.push({ source: `p:${p.slug}`, target: `t:${k}`, kind: 'about' }); use(`t:${k}`, t); }
    for (const k of p.methods) { links.push({ source: `p:${p.slug}`, target: `m:${k}`, kind: 'uses' }); use(`m:${k}`, t); }
    for (const k of p.institutions) links.push({ source: `p:${p.slug}`, target: `i:${k}`, kind: 'at' });
    for (const s of p.ledTo) links.push({ source: `p:${p.slug}`, target: `p:${s}`, kind: 'ledTo' });
  }
  for (const [k, label] of Object.entries(themes)) {
    if (firstUse.has(`t:${k}`)) nodes.push({ id: `t:${k}`, kind: 'theme', label: label[lang], date: firstUse.get(`t:${k}`)! });
  }
  for (const [k, label] of Object.entries(methods)) {
    if (firstUse.has(`m:${k}`)) nodes.push({ id: `m:${k}`, kind: 'method', label: label[lang], date: firstUse.get(`m:${k}`)! });
  }
  for (const e of experiences) {
    nodes.push({ id: `i:${e.id}`, kind: 'institution', label: e.org[lang], date: ym(e.start), meta: e.role[lang] });
    if (e.partOf) links.push({ source: `i:${e.id}`, target: `i:${e.partOf}`, kind: 'partOf' });
  }
  // Within one moment, show the context (institution, theme) before the project.
  const rank = { institution: 0, theme: 1, method: 2, project: 3 } as const;
  nodes.sort((a, b) => a.date - b.date || rank[a.kind] - rank[b.kind]);
  return { nodes, links };
}
