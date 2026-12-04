# RUNBOOK: cgclabs-website

## Preview locally
Run `vercel dev --listen 8000` in this folder and visit http://localhost:8000. Plain file servers need equivalent clean URL handling for the extensionless service routes.

## Edit copy
Edit the HTML files directly. After any copy edit, run the greps in TESTING.md (banned words, proof points, pricing). Keep sentences short; no em dashes.

## Deploy

Production source: `CCallahan308/cgclabs-website`, branch `main`, Vercel project `cgclabs-website` (`prj_NMXWgMxgeZG8ur34kbn2sZnj0rwR`). The public domain is `cgclabs.org`. The separate `cgc-labs` React project is an older website-focused site; it is not the production source for this domain.

Any static host:
- **Vercel:** import the folder as a project, framework preset "Other", output directory `.`.
- **Netlify:** drag the folder into Netlify Drop.
- **GitHub Pages:** push this folder to a repo, enable Pages on main.

## Recover
Everything is plain text in git-able files. If a page breaks visually, the cause is almost always in `assets/style.css` (tokens at the top).

## Search visibility

1. Run `node scripts/check-seo.mjs` before publishing.
2. Keep internal links, canonical URLs, and sitemap entries on `https://cgclabs.org` with clean paths.
3. Update sitemap `lastmod` only for a significant page change.
4. Sign in to [Google Search Console](https://search.google.com/search-console) with the site owner's Google account.
5. Add `cgclabs.org` as a Domain property and complete Google's DNS verification instructions. If using a URL-prefix property instead, use `https://cgclabs.org/` and complete an offered verification method.
6. Submit `https://cgclabs.org/sitemap.xml` in Sitemaps after verification.
7. Inspect `/` and `/data-engineering` with URL Inspection and request indexing if appropriate.
8. Track impressions, clicks, and relevant consulting queries in Performance. Allow several weeks before assessing changes.

Search Console verification was not established during this edit; the browser was signed out. The user was unsure whether a property exists. No sitemap was submitted through Search Console. The robots file advertises it for crawlers.

At the audit, `www.cgclabs.org` did not resolve and was absent from this Vercel project's domain list. The apex domain was verified. To support `www`, add its DNS record and a Vercel redirect to the apex through the domain owner's account.

References: [Google's SEO guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), [sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

## Agent readiness (Markdown for agents, Link headers, agent skills)

- Markdown twins (`index.md`, `analytics.md`, ...) and `.well-known/agent-skills/index.json` are generated: run `node scripts/build-agent-files.mjs` after any page, skill or contact-email edit. `node scripts/check-seo.mjs` fails if they are stale.
- `Accept: text/markdown` negotiation is done in Cloudflare, not Vercel (Vercel rewrites do not override static files, and Cloudflare's own Markdown for Agents needs a paid plan). Two zone Transform Rules (URL rewrite, phase `http_request_transform`) rewrite `/` to `/index.md` and `/<page>` to `/<page>.md` when the Accept header contains `text/markdown`. Rule descriptions start with "Markdown for agents". If a page is added, add it to the page list in the second rule, to `pages` in `scripts/build-agent-files.mjs`, and to `vercel.json`.
- Verify: `curl -i -H 'Accept: text/markdown' https://cgclabs.org/` returns `content-type: text/markdown` and `vary: Accept`; the same request without the header returns HTML.
- Scan: `curl -s -X POST https://isitagentready.com/api/scan -H 'content-type: application/json' -d '{"url":"https://cgclabs.org"}'`.
- No A2A card, MCP server card, API catalog or OAuth metadata is published because no such endpoints exist. Add them only if CGC Labs ships one.

## [to fill]
- Calendly URL (swap the mailto CTAs when available)
- OG image (1200x630) if social previews are wanted

## IndexNow

Bing (and partners that use the IndexNow protocol) are notified of published URLs by a GitHub Action on push to `main`.

- The key file is a 32-character hex file at the site root, currently `0870b715cf9096e766244c342a2ff107.txt`, also served at `https://cgclabs.org/0870b715cf9096e766244c342a2ff107.txt`. The file body is the key itself.
- `.github/workflows/indexnow.yml` waits until that file returns HTTP 200 with the matching body, then POSTs every URL in `sitemap.xml` to `https://api.indexnow.org/indexnow`.
- To run the same ping locally after a deploy: `node scripts/ping-indexnow.mjs --wait`.
- If you rotate the key, replace the `.txt` file, update the filename in the `vercel.json` text-file header source, and keep a single hex-named key file in the site root.
