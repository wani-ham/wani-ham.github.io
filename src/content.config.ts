import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per project per language:
//   src/content/projects/en/<slug>.md   (required, the source of truth)
//   src/content/projects/ko/<slug>.md   (optional translation)
//   src/content/projects/fr/<slug>.md   (optional translation)
// A translation only needs title, summary and the body; anything it leaves
// out (dates, themes, links...) is taken from the English file.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date().optional(),
    end: z.coerce.date().optional(),
    status: z.enum(['done', 'ongoing', 'planned']).optional(),
    role: z.string().optional(),
    themes: z.array(z.string()).optional(),
    methods: z.array(z.string()).optional(),
    institutions: z.array(z.string()).optional(),
    ledTo: z.array(z.string()).optional(),
    notRelatedTo: z.array(z.string()).optional(), // never shown as related projects, in either direction
    tier: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(), // 1 = most important
    order: z.number().optional(), // place within its tier; projects without one follow, newest first
    links: z.array(z.object({ label: z.string(), url: z.string() })).optional(),
  }),
});

// Full article texts, one file per article: src/content/writing/<slug>.md
// Titles, dates and summaries are in src/data/writing.ts.
const writing = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/writing' }),
});

export const collections = { projects, writing };
