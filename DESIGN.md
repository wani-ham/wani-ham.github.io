# Design

Design preferences for Taewan HAM's personal website. Read this before changing anything visual.

Items marked **(chosen)** are Taewan's stated preferences: do not change them without asking. Items marked **(proposed)** are working details that follow from those choices or from the existing site, and can be adjusted.

## In one sentence

A warm paper page with dark green ink accents that reads easily, moves gently, and has one thing worth playing with.

## Principles

1. **Playful and interactive (chosen).** Visitors should want to explore, not only read.
2. **One signature piece (chosen).** Put the playfulness into a single memorable interactive element. The dust network on the main page is that piece (chosen); everything around it supports it.
3. **Connections are the story (chosen).** The network exists to show how places, interests, skills and work relate.
4. **Clear before clever (chosen).** Earlier project views failed here: the full network map showed everything at once and was hard to read, the metro map was rejected, the animated molecule was too complicated, and the focus map looked poorly designed.

## Colour

Dark green is the accent on a warm off-white background (chosen). It replaces the original blue. It is not a page background.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--bg` | `#fbfaf7` | `#141413` | Page |
| `--surface` | `#ffffff` | `#1c1c1b` | Cards, panels |
| `--ink` | `#1b1b1a` | `#ecebe7` | Text |
| `--muted` | `#6b6a66` | `#a09e98` | Dates, secondary text |
| `--line` | `#e4e1da` | `#2f2e2b` | Borders, dividers |
| `--accent` | `#1f4d3a` | `#8fc4a6` | Links on hover, active states, buttons on hover, focus ring |
| `--accent-soft` | `#e3ede7` | `#1d3328` | Tag and notice backgrounds |

The exact green values are proposed; the neutrals are the site's existing ones.

- Text on an accent background uses `--bg`, never fixed white. White on the dark-mode green has a contrast of only 2:1.
- Dark green sits close to the ink colour, so never signal a link or state by colour alone. Add an underline, border or fill.
- Use neutrals and green throughout, including the network.
- Support light and dark mode, with a toggle in the header (chosen). The site opens in light mode whatever the system setting, and remembers the visitor's choice once they use the toggle. (chosen)

## Typography

Serif headlines with sans-serif body text (chosen).

- **Serif** (`--serif`): name, page titles, tagline, card and project titles. Weight 500, line height 1.15.
- **Sans** (`--sans`): body text, navigation, labels, dates, buttons. Body is 17px with a line height of 1.6.
- Section labels are small uppercase sans in `--muted`.
- Keep long text within `--measure` (44rem).
- Korean pages use Nanum (chosen): Nanum Myeongjo in the serif role and Nanum Gothic in the sans role. The files are served from the site itself and load on Korean pages only.
- The name is Taewan HAM in every language, in the Latin serif. On the home page 함태완 and 咸泰完 sit centred below it, 함태완 in Chosun Gungseo and 咸泰完 in Ma Shan Zheng, a bold flowing brush (chosen). They are a drawing, `src/assets/native-names.svg`, because the Chosun font file is large and may not be modified. Sans-serif was rejected here.
- Every font choice must work in English, Korean and French. Korean uses `word-break: keep-all`. Check headlines in all three, because lengths differ.

## Layout

Balanced density (chosen): comfortable to read, with several items visible at once.

- Page width is 68rem, or 84rem for the projects page.
- Leave about 4rem between sections and 1rem between cards.
- Separate things with space and thin lines before reaching for boxes or shadows.
- The top bar hides unless the mouse is at the top of the window (chosen). It shows for about two seconds on arrival, appears on keyboard focus, and always stays visible on touch screens. (proposed)
- On phones, use a single column with no horizontal scrolling.

## Motion

Scroll reveals and smooth page transitions are welcome (chosen).

- **Scroll:** content fades in and rises slightly, about 12px, once. It does not replay when scrolling back. (proposed)
- **Page transitions:** a short cross-fade; a project title may carry over from the list to its page. (proposed)
- **Timing:** 150ms for direct responses, 300–500ms for reveals and transitions, easing out. (proposed)
- Content must be visible without JavaScript, and motion must never delay reading.
- Under `prefers-reduced-motion`, turn off reveals, transitions and automatic movement.

## Main page

One page that visitors scroll through, with scroll-driven effects (chosen).

1. **Name and introduction (chosen).** The name keeps one size (chosen). The introduction is justified, and left-aligned on phones, with a thick dark green underline on its key phrases (chosen). It darkens word by word on scroll (proposed), and the underlines draw in step with the words (chosen).
2. **About, education and experience (chosen).** A green line draws down each timeline. (proposed)
3. **Selected projects (chosen).** Tier 1 projects in one horizontal row of cards that scrolls sideways (chosen), with arrow buttons (proposed), then a button to the projects page (chosen).
4. **Network of Taewan (chosen).** Taewan in the centre, labelled Me / 나 / Moi (chosen) because the site speaks in the first person, linked to places, interests, skills and hobbies, drawn as scattered interactive 3D dust. Clicking a cluster zooms into it and shows what it connects to (chosen).
   - The first view has seven clusters: Quantum, AI, Disinformation, Tech policy, Writing, Education and Hobbies. Tools and places sit one level in. (chosen)
   - Yonsei, Sciences Po, Paris and Seoul sit under Education; photography, cinema, swimming and clarinet sit under Hobbies (chosen).
   - A project's cluster size follows its tier (chosen): more grains, a wider cloud and a larger name for tier 1, the least for tier 3. Other nodes use the middle size. (proposed)
   - Nodes are scattered unevenly, never evenly spaced; two nodes never form a straight line through the centre (chosen). Each cluster keeps its own shape between visits. (proposed)
   - Articles are not nodes. The single Writing node opens the Writing page, which lists them by theme. (chosen)
   - Scrolling to the section gathers the scattered dust into the network. (proposed)
   - The first view turns slowly and stops while a name is pointed at. An open cluster faces the visitor, so every name can be read. (proposed)
   - Names are real buttons; Escape or the button at the top left returns to Taewan. (proposed)
   - The code loads only near the section and pauses off screen. (proposed)

- Scroll effects follow the scroll position in both directions. They never take over scrolling or hide text.

## Projects page

A grid of every project, filtered by theme (chosen). There is no map view (chosen).

- Projects come in three tiers (chosen). A higher tier has a larger card, placed first. Tier 1 projects also appear on the main page. The number of tiers and their sizes are proposed.
- A project without text yet shows its summary but does not link to an empty page (chosen).

## Never

- Decorative icons or emoji (chosen). An icon is allowed only when it carries meaning, such as an external-link arrow, a play/pause control or the light/dark toggle.
- The metro map, the focus map, or the molecule with constantly orbiting projects (chosen).

## Before finishing a visual change

- [ ] Checked in light and dark mode
- [ ] Checked at phone and desktop widths
- [ ] Checked in English, Korean and French
- [ ] Usable by keyboard, with a visible focus ring
- [ ] Calm with reduced motion turned on
- [ ] Text contrast at least 4.5:1

## Still open

- The network's nodes and one-sentence notes in `src/data/network.ts` are drafts for Taewan to correct.
- Reference sites, films or photographs whose look should influence this one.
- Whether Taewan's own photography should appear on the site, and where.
