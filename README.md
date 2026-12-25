# AI Evaluation Atlas

A public map of how AI systems are tested, judged, audited, and monitored.
Browse evaluation methods, benchmarks, standards, infrastructures, and
institutions — each entry separates what an evaluation measures from what
its results can actually support.

An independent research project by [Monica Kodwani](https://monicakodwani.github.io/).

- **Live site:** https://atpause.org/atlases/ai-evaluation/
- **Stack:** Astro 5 + TypeScript, static generation, Markdown content with
  build-validated frontmatter, minimal client-side JavaScript, no tracking,
  no runtime APIs.

## Layout

```text
astro.config.mjs          site/base config (base = /ai-evaluation-atlas)
package.json              scripts: dev, build, preview, check
public/                   favicon, social card (static assets)
templates/                copyable frontmatter templates (not built)
look/                     how the atlas is dressed on atpause.org (not built)
cases/                    real cases shown on atpause.org (not built)
src/
├── config.ts             version number, names, tagline, URLs  ← edit version here
├── content.config.ts     frontmatter schemas (build fails on bad values)
├── data/
│   ├── vocabularies.ts   ALL controlled vocabularies and labels
│   ├── default-questions.ts  fallback "Questions to Ask" per entry type
│   ├── glossary.ts       glossary terms
│   ├── lifecycle.ts      lifecycle-page editorial content
│   └── taxonomy.ts       taxonomy-page editorial content
├── content/              ← ALL Atlas entries live here as Markdown
│   ├── methods/          evaluation methods
│   ├── benchmarks/       benchmarks and suites
│   ├── infrastructures/  harnesses and eval infrastructure
│   ├── standards/        standards and frameworks
│   ├── institutions/     evaluating institutions
│   ├── observatories/    observatories and registries
│   ├── documentation/    documentation artifacts (model cards, …)
│   ├── concepts/         evaluation-science concepts
│   ├── guides/           long-form guides
│   └── sources/          source records (separate from entries)
├── components/           badges, cards, filters, source lists, …
├── layouts/              page shells (AtlasLayout, EntryLayout, GuideLayout)
└── pages/                routes (home, explore, taxonomy, lifecycle, …)
```

## Where it is shown

The atlas is at https://atpause.org/atlases/ai-evaluation/, with a look of its own.
Building this project alone gives the plain version. The old address,
monicakodwani.com/ai-evaluation-atlas/, only sends people to PAUSE
(`scripts/leave_forwarding.mjs`, run by the deploy workflow).

- `look/look.mjs` changes the built pages. `look/inside.mjs` turns each entry's
  own claims into questions to answer, puts the red pen on the misconceptions,
  and writes the Cases page. `look/files/` has the stylesheet, script and fonts.
- `cases/cases.mjs` holds things that really happened. Each names its source,
  and `on` lists the entries and guides it also appears on. They are not part
  of the reviewed entries. Read the source again before writing any number.

## Public routes

| Route | Page |
|---|---|
| `/ai-evaluation-atlas/` | Homepage |
| `/ai-evaluation-atlas/how-to-use/` | Start here: reading order and shortcuts |
| `/ai-evaluation-atlas/editorial-philosophy/` | How the Atlas should be read |
| `/ai-evaluation-atlas/explore/` | Searchable, filterable directory |
| `/ai-evaluation-atlas/taxonomy/` | Three taxonomy views |
| `/ai-evaluation-atlas/lifecycle/` | Lifecycle map (design → retirement) |
| `/ai-evaluation-atlas/guides/` (+ `/guides/<id>/`) | Editorial guides |
| `/ai-evaluation-atlas/methodology/` | Inclusion, classification, sources |
| `/ai-evaluation-atlas/about/` | About the project |
| `/ai-evaluation-atlas/changelog/` | Version history |
| `/ai-evaluation-atlas/compare/` | Side-by-side entry comparison |
| `/ai-evaluation-atlas/glossary/` | Term definitions with anchors |
| `/ai-evaluation-atlas/<collection>/<id>/` | Entry detail pages |

## Run locally

```bash
npm install
npm run dev
```

Then open the printed URL — the site serves under `/ai-evaluation-atlas/`.

## Build and checks

```bash
npm run build     # static build into dist/ (validates all frontmatter)
npm run check     # astro check: TypeScript + template diagnostics
```

A quick internal-link check over the built output:

```bash
npm run build && npx --yes linkinator "file://$(pwd)/dist/index.html" --recurse --silent
```

## Deploy (GitHub Pages)

1. Create a GitHub repository named **`ai-evaluation-atlas`** under the
   `monicakodwani` account. (The name matters: GitHub serves project sites
   at `https://<user>.github.io/<repo-name>/`, and `base` in
   `astro.config.mjs` is set to `/ai-evaluation-atlas`. If you pick a
   different repo name, change `base` to match.)
2. Push this project to it (`main` branch).
3. In the repository settings, set **Pages → Source → GitHub Actions**.
4. `.github/workflows/deploy.yml` runs on every push to `main`. It builds the
   site, then replaces the pages with notes that lead to atpause.org.

## How to add a new entry

1. Copy the matching template from `templates/` (method, benchmark,
   standard) into the right folder under `src/content/`.
2. Name the file `<id>.md`, where `<id>` equals the `id` field (kebab-case).
3. Fill in the frontmatter. Every categorical field takes values from
   `src/data/vocabularies.ts` — anything else fails the build with the file
   and field named.
4. Write the evidence boundaries first: `evidence_produced`,
   `appropriate_claims`, `inappropriate_claims`, and `combine_with` are the
   heart of every entry. Then add the teaching apparatus:
   `misconceptions` (misconception/reality pairs), `questions_to_ask`
   (entries without them fall back to per-type defaults in
   `src/data/default-questions.ts`), and — only where a genuine
   disagreement exists — `debates` with fairly summarized positions. Give
   every entry a `why_it_matters`; it renders as a prominent block near
   the top.
5. Set honest statuses: `status` (source verification) and `content_status`
   (completeness). Draft and needs-verification entries get visible badges
   automatically — that is a feature, not a problem.
6. Run `npm run build` and fix anything it reports.

No component or page edits are needed; the Explore page, search, filters,
compare, and detail pages pick new entries up automatically.

## How to add or verify a source

1. Copy `templates/source-entry.md` into `src/content/sources/` as
   `src-<firstauthor-or-org>-<year>-<keyword>.md`.
2. Record only what you can actually confirm. **Never guess a DOI, URL,
   year, or author list** — omit the field and say in `notes` what still
   needs confirmation.
3. While unconfirmed, keep `verification_status: unverified` (rendered as
   "Needs source verification").
4. To verify: open the original source, confirm title/authors/year/venue,
   add `url` (and `doi` if real), set `accessed` to today, and flip
   `verification_status: verified`.
5. Reference the record from entries via `primary_sources` /
   `secondary_sources` (use the record's `id`).
6. When an entry's key claims are all backed by verified records, upgrade
   the entry's `status` to `partially-verified` or `verified` and update
   `last_reviewed`.

## Evidence classes and statuses

- **Evidence class** (one per entry) describes how formalized and adopted a
  practice is: `formal-standard`, `industry-practice`,
  `research-convention`, `emerging`, `proposed`. It is not a quality
  ranking — see `/methodology/`.
- **Maturity**: `established`, `common-contested`, `emerging`,
  `experimental`, `draft`.
- **Entry status** (source verification): `verified`, `partially-verified`,
  `needs-verification`, `draft`.
- **Content status**: `complete`, `substantive-draft`, `outline`, `stub`.

## How to feature an entry

Set `featured: true` in its frontmatter. The homepage shows up to six
featured entries.

## How to add a guide

Copy `templates/guide-entry.md` into `src/content/guides/`, give it a
unique `order`, and write the body with `##` sections (they populate the
table of contents automatically). Guides with `content_status: outline` or
`stub` are labeled "Draft in progress" on cards.

## How to update the changelog

Edit `src/pages/changelog/index.astro` and add a new `<h2>` block at the
top. When cutting a release, bump `ATLAS_VERSION` in `src/config.ts` —
footer, About, Methodology, and Changelog all read from it.
