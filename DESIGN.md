# CGC Labs / Engineering studio

Rebuilt October 22, 2026 at the user's request. This replaces the earlier paper, serif, and Brick visual system. The audience remains organizations of every size hiring an independent data engineer.

## Visual idea

A clear route through complicated data. Use a bespoke routing diagram, large grotesk typography, precise rules, and generous but bounded whitespace. The diagram describes a workflow, not a live system or measured performance. No stock dashboards, customer logos, decorative particles, gradients, glass, or generic feature-card grids.

Brand identity: retain the original stacked CGC / LABS artwork in `assets/logo.png`. The user requested this logo to stay consistent with existing business cards. Do not replace it with the routing icon or redraw it as a new wordmark. The PNG is copied unchanged from the earlier site.

## Tokens

- Slate & Amber, Wada combination 140: https://sanzo-wada.dmbk.io/combination/140. Canvas `#f5f8fa`; raised surface `#ffffff`; soft surface `#e3edf1`.
- Slate ink `#1b3644`; secondary ink `#4c6270`; rules `#a8bcc4`.
- Golden Yellow (amber) `#fa9442` for action, routing nodes, and one accent word. Antwarp Blue (teal) `#008aa1` for diagram details; darkened teal `#005568` for readable links and focus.
- Display: Cabinet Grotesk 800. Body: General Sans 400/500/600. System sans fallbacks. Tabular figures for evidence.
- Official Fontshare CSS with `display=swap`. Fonts are not redistributed in this public repository. License: https://www.fontshare.com/licenses/itf-ffl.
- Home H1 clamp 56-96px, section headings 36-56px, body 16-19px, supporting proof and contact text 14px, schematic labels 11-12px. Short line lengths, tight display leading, and display tracking of -0.035em.
- Container 1280px maximum; 48px desktop gutters, 24px tablet, 20px mobile. Sections 72-96px desktop and 52-64px mobile.
- Square composition edges; 4px buttons; rounded nodes only where the diagram needs them.

## Composition

Home: split hero and routing artwork, prior-work evidence strip, asymmetric service directory, three delivery steps, founder introduction, concise contact panel. Service pages: distinct schematic, deliverable rows, relevant evidence, contact. Analytics retains its engagement terms. Legal pages use a readable text column.

Navigation includes data engineering, analytics, websites, MeasureMap, and one amber booking action that opens a 20-minute Calendly call. Preserve clean routes, metadata, bookmarks, and accessible dialog behavior. A selectable fallback email and copy action accompany the initial inquiry; the address and reply guidance also accompany the closing action. Copy feedback includes manual-copy guidance when clipboard access fails. Touch targets are at least 44px. No content waits for entrance animation. Footer headings use level two with a compact visual class.

## Motion and responsive behavior

Restrained 180-240ms interaction transitions. One small routing marker animates inside the hero artwork. Disable animation and smooth scrolling under reduced motion. No count-up numbers, custom scroll engine, or particle effects.

At 900px navigation changes to a modal drawer. Tablet service heroes stack; the home hero keeps its two-column composition. On phones the home hero reads as copy, prior-work evidence, then schematic. Proof labels sit below values. Service rows, steps, and contact stack. Below 360px, metrics and pricing use compact type and padding so they fit the viewport. No fixed desktop canvas or clipped content.

## References and review

The supplied resource informed the order: references, system, components, motion, typography, review. https://www.siteinspire.com/ informed reference selection. https://boc.studio/ informed strong typographic identity; https://thisislandscape.com/ informed sparse framing and editorial pacing. Their assets and layouts are not reproduced. The DESIGN.md approach follows https://github.com/VoltAgent/awesome-design-md.

Review against the supplied 20 UX laws: one inquiry goal, limited choices, visible focus/states, grouped information, clear reading order, progressive service detail. The contact page has a single-page project brief (not a multistep flow) and a Calendly booking action. Form fields use visible labels, required-state text, and a focus ring. Native keyboard and responsive checks are required alongside source tests.
