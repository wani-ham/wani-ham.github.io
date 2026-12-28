import { getCollection, type CollectionEntry } from 'astro:content';
import { experiences, methods, themes } from '../data/profile';
import { defaultLang, type Lang } from '../i18n/ui';

export type Project = {
  slug: string;
  lang: Lang; // language of the title and summary
  bodyLang: Lang; // language of the page text
  translated: boolean; // false when the page text falls back to English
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
  notRelatedTo: string[];
  tier: 1 | 2 | 3; // 1 = most important
  links: { label: string; url: string }[];
  hasPage: boolean; // false while the English file has no text below its header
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
    const trBody = tr?.body?.trim() ? tr : undefined; // a translation may cover only the card
    const themesList = d.themes ?? [];
    const methodsList = d.methods ?? [];
    const instList = d.institutions ?? [];
    check(slug, 'theme', themesList, (k) => k in themes);
    check(slug, 'method', methodsList, (k) => k in methods);
    check(slug, 'institution', instList, (k) => institutionIds.has(k));
    projects.push({
      slug,
      lang: tr ? lang : defaultLang,
      bodyLang: trBody ? lang : defaultLang,
      translated: lang === defaultLang || !!trBody,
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
      notRelatedTo: d.notRelatedTo ?? [],
      tier: d.tier ?? 3,
      links: tr?.data.links ?? d.links ?? [],
      hasPage: !!en.body?.trim(),
      entry: trBody ?? en,
    });
  }
  for (const p of projects) {
    for (const s of p.ledTo) {
      if (!base.has(s)) throw new Error(`Project "${p.slug}": ledTo points to unknown project "${s}".`);
    }
  }
  const order = (p: Project) => base.get(p.slug)!.data.order ?? Infinity;
  projects.sort((a, b) => a.tier - b.tier || (order(a) === order(b) ? b.date.getTime() - a.date.getTime() : order(a) - order(b)));
  cache.set(lang, projects);
  return projects;
}

/** Projects that get their own page. */
export async function getSlugs(): Promise<string[]> {
  return (await getProjects(defaultLang)).filter((p) => p.hasPage).map((p) => p.slug);
}
