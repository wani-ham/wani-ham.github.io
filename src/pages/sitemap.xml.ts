import type { APIRoute } from 'astro';
import { getProjects, getSlugs } from '../lib/projects';
import { writing } from '../data/writing';
import { languages, localizedHref, type Lang } from '../i18n/ui';

// Lists each page once per language it is really written in.
// Copies that fall back to English point to the English page, so they are left out.
export const GET: APIRoute = async ({ site }) => {
  const origin = site!.toString().replace(/\/$/, '');
  const all = Object.keys(languages) as Lang[];
  const paths: string[] = [];
  for (const l of all) {
    for (const p of ['/', '/projects/', '/projects/writing/']) paths.push(localizedHref(p, l));
  }
  const slugs = await getSlugs();
  for (const l of all) {
    const projects = await getProjects(l);
    for (const slug of slugs) {
      if (projects.find((p) => p.slug === slug)?.translated) paths.push(localizedHref(`/projects/${slug}/`, l));
    }
  }
  for (const { articles } of writing) {
    for (const a of articles) paths.push(localizedHref(`/projects/writing/${a.slug}/`, a.lang));
  }
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map((p) => `  <url><loc>${origin}${p}</loc></url>`).join('\n') +
    '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
