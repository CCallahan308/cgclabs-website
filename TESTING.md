# TESTING: what must pass to call this done

1. **Banned-word grep returns nothing** on all public HTML files: `cutting-edge, revolutionary, world-class, best-in-class, AI-powered, next-gen, game-changing, synergy, leverage, unlock, transform, empower, passionate, seamless, elite, ninja, rockstar` (case-insensitive).
2. **No em dashes or en dashes** in any file (grep for the characters).
3. **Proof-point grep:** the only outcome numbers present are 22-point NPS lift, first-ever 75th percentile HCAHPS, $150,000 vendor replaced, $10,000/yr savings, and 200+ automated reports and submissions with zero missed deadlines. Preserve Veradigm-to-Paragon BI-side work alongside Altera. Attribute historical hospital outcomes to prior in-house employment. Do not claim four years.
4. **Pricing grep:** $8,500 and $15,000/mo appear on analytics.html and the three SEO service pages. The service pages also carry the $125/hour rate and the MeasureMap price ($12,500 one-time per deployment plus $125 per seat per month). No other price strings. No christiangcallahan.tech or github.com links on any page or in llms files.
5. **Prior employer never named**. Public location is McCook, Nebraska (city and state only; no street address). The Sheridan, Wyoming virtual office address must not appear.
6. **Links resolve:** every internal href points to an existing file or anchor.
7. **Visual pass:** each page screenshotted at desktop and mobile widths; nav, drawer, stat grid, cards, footer verified.
8. **Accessibility:** single h1 per page, skip link works, focus-visible ring, aria-current on active nav, drawer focus behavior, reduced-motion respected.

## Search checks

Run `node scripts/check-seo.mjs`. This checks canonical and social URLs, crawl files, structured data, contextual product links, and local links without network access.

## Interaction regression checks

Run `node scripts/check-ui.mjs`. The dependency-free tests exercise menu focus, background isolation, close paths, preserved state, desktop resize, and initial dialog/email contracts on all public pages. Browser checks must also verify native Tab order and inert behavior, visible focus, and responsive layout.

After any page, skill or contact-email change, run `node scripts/build-agent-files.mjs` first. The search checks fail when the Markdown twins or the skills index digests are stale.
