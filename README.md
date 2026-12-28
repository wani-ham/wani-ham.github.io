# Personal website

Astro site with two tabs (Home, Projects) and one page per project, in English, Korean and French.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs to dist/
```

## Where things live

| What | File |
| --- | --- |
| Name, tagline, About text, contact links | `src/data/profile.ts` (`person`) |
| Experience (Home timeline, institutions on project pages) | `src/data/profile.ts` (`experiences`) |
| Themes (tags and filters) and methods (tags on project pages) | `src/data/profile.ts` (`themes`, `methods`) |
| Projects | `src/content/projects/en/<slug>.md` |
| Project translations | `src/content/projects/ko/<slug>.md`, `src/content/projects/fr/<slug>.md` |
| Articles on the Writing page, grouped by theme | `src/data/writing.ts` (title, date, summary) and `src/content/writing/<slug>.md` (full text) |
| Interface words (buttons, labels) | `src/i18n/ui.ts` |
| Colours and layout | `src/styles/global.css` |
| Main page sections and scroll effects | `src/components/HomePage.astro` |
| Dust network: nodes, notes, links and short project names (projects join by themselves) | `src/data/network.ts` |
| How the dust looks and moves | `src/scripts/dust.ts` |
| CV | replace `public/Taewan-HAM-CV.pdf`; the button in About opens it in a new tab |

Home and the projects page are generated from these files, so a new project only needs one new Markdown file.

### Adding a project

Copy any file in `src/content/projects/en/`, rename it (the file name becomes the URL), and edit the header:

```yaml
title: …
summary: One or two sentences, shown on cards.
date: 2026-10-01          # used for ordering
end: 2026-12-01           # optional
status: done              # done | ongoing | planned
role: …                   # optional
themes: [disinformation]  # keys from src/data/profile.ts
methods: [osint]
institutions: [sciences-po]
ledTo: [another-slug]     # optional, lists the two as related projects
notRelatedTo: [another-slug]  # optional, never lists the two as related projects
order: 1                  # optional, place within its tier; the rest follow, newest first
tier: 1                   # 1 = largest, also shown on Home; 2 = medium; 3 = small (default)
links:
  - { label: GitHub, url: https://github.com/… }
```

A project with no text below its header appears on the projects page with its summary, but has no page of its own. The page appears as soon as you add text.

A misspelt theme, method or institution key stops the build with a message saying which one.

### Translating a project

Create `src/content/projects/fr/<same-slug>.md` with only `title`, `summary` (and optionally `role`, `links`) in the header and the translated body. Everything else is taken from the English file. Until a translation exists, the page shows the English text with a short notice. Leave the body out to translate only the card.

## Deploy to GitHub Pages

1. Create a repository named **`<your-username>.github.io`** on GitHub.
2. In `astro.config.mjs`, set `site` to `https://<your-username>.github.io`. If you use another repo name, also set `base: '/<repo-name>/'`.
3. Push:
   ```bash
   git init
   git add .
   git commit -m "First version"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
   git push -u origin main
   ```
4. On GitHub: **Settings → Pages → Source: GitHub Actions**.

Every push to `main` rebuilds and publishes the site (`.github/workflows/deploy.yml`).
