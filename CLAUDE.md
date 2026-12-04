# cgclabs-website

Static multi-page site for CGC Labs (intended to publish at cgclabs.org). Plain HTML + one CSS file + one small JS file. No build step, no dependencies.

## Current positioning (2026-10-20)
Data engineering for organizations of every size is the primary offer. Business analytics and storefront websites are secondary. Healthcare references describe verified prior work only; they do not define the audience. This user direction supersedes older healthcare positioning. Preserve compact copy. The October 22 user request authorizes a full UI rebuild; DESIGN.md and STYLE.md supersede earlier visual rules.

## Read first
The library-level rules apply here in full: `../CLAUDE.md` (non-negotiables, brand voice, method lexicon) and `../02 - Brand and Web/Website Theme Bible.md` (design tokens, components, copy bank). This file only adds project-local conventions.

## Files
- `index.html`, `analytics.html`, `website.html`, `data-engineering.html`: pages
- `hire-a-data-engineer.html`, `healthcare-data-engineering.html`, `rural-hospital-analytics.html`: SEO service pages (December 2026)
- `*.md` next to each page (`index.md`, `analytics.md`, ...) and `.well-known/agent-skills/`: generated Markdown twins and the agent skills index. Served for `Accept: text/markdown` through the rewrites in `vercel.json`. After editing any page, SKILL.md, or the contact email, run `node scripts/build-agent-files.mjs` and commit the output (`--check` verifies it, and `scripts/check-seo.mjs` fails if it is stale). The two SKILL.md files are hand-written and carry no prices and the current contact email.
- `blog/index.html` and `blog/*.html`: Insights (blog). Served at `/blog` and `/blog/<slug>` through `cleanUrls`. Each post carries BlogPosting and FAQPage JSON-LD, is listed in `sitemap.xml`, `llms.txt`, and the page maps in `scripts/`, and has a Markdown twin under `blog/`. Prior-employer rule applies: never name or identify the former hospital.
- `assets/style.css`: all current design tokens and components; see DESIGN.md
- `assets/site.js`: mobile nav drawer and nav scroll state
- `assets/favicon.svg`

## Conventions
- Current contact email: `christian.g.callahan@cgclabs.org`. Use it in displayed addresses, every mailto link, and organization structured data until the user requests another change.
- Copy: first person, founder-voiced, short sentences. No hype words, no emojis, no em dashes in any new copy.
- Verified proof points only (see `../CLAUDE.md` #4). Prior employer stays "a rural Critical Access Hospital in the Midwestern US."
- Prices (owner decision, 2026-12-03): the locked numbers on `analytics.html` ($8,500 diagnostic, $7,500/mo retainer), the hourly rate (data analytics and data engineering start at $125/hour), and MeasureMap ($12,500 one-time per deployment plus $125 per seat per month, volume pricing and a 12-month payment plan discount available; never invent discount percentages, say contact for volume pricing). The hourly rate and MeasureMap price appear on the three SEO service pages (`hire-a-data-engineer.html`, `healthcare-data-engineering.html`, `rural-hospital-analytics.html`), `llms.txt` and `llms-full.txt`. No other prices anywhere.
- No portfolio or GitHub project examples on cgclabs.org (it is the business site for consulting contracts and MeasureMap). Do not link christiangcallahan.tech or GitHub projects, and do not cite work that is only described there.
- Follow DESIGN.md: Cabinet Grotesk and General Sans, slate ink, cool neutrals, amber contact panel, native workflow schematics, and restrained motion.

## Commands
- Preview: `vercel dev --listen 8000` in this folder, which handles the clean routes in `vercel.json`.
- Deploy: static hosting (Vercel/Netlify/GitHub Pages). See RUNBOOK.md.

## Verification before done
See TESTING.md. Run the banned-word and proof-point greps after any copy edit.
