// Generates the agent-facing files from the published HTML pages:
//   - one Markdown twin per page (index.md, hire-a-data-engineer.md, ...)
//   - .well-known/agent-skills/index.json with SHA-256 digests of each SKILL.md
// Dependency-free. Run `node scripts/build-agent-files.mjs` after editing any page
// or skill, and commit the output. `--check` fails if the files are out of date.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync, readdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const origin = "https://cgclabs.org";
export const pages = new Map([
  ["index.html", { path: "/", md: "index.md" }],
  ["data-engineering.html", { path: "/data-engineering", md: "data-engineering.md" }],
  ["analytics.html", { path: "/analytics", md: "analytics.md" }],
  ["hire-a-data-engineer.html", { path: "/hire-a-data-engineer", md: "hire-a-data-engineer.md" }],
  ["healthcare-data-engineering.html", { path: "/healthcare-data-engineering", md: "healthcare-data-engineering.md" }],
  ["rural-hospital-analytics.html", { path: "/rural-hospital-analytics", md: "rural-hospital-analytics.md" }],
  ["website.html", { path: "/website", md: "website.md" }],
  ["about.html", { path: "/about", md: "about.md" }],
  ["contact.html", { path: "/contact", md: "contact.md" }],
  ["privacy.html", { path: "/privacy", md: "privacy.md" }],
  ["cookies.html", { path: "/cookies", md: "cookies.md" }],
  ["blog/index.html", { path: "/blog", md: "blog/index.md" }],
  ["blog/how-to-hire-a-data-engineer.html", { path: "/blog/how-to-hire-a-data-engineer", md: "blog/how-to-hire-a-data-engineer.md" }],
  ["blog/how-to-cut-a-hospital-measure-list.html", { path: "/blog/how-to-cut-a-hospital-measure-list", md: "blog/how-to-cut-a-hospital-measure-list.md" }],
  ["blog/what-is-a-kpi-in-healthcare.html", { path: "/blog/what-is-a-kpi-in-healthcare", md: "blog/what-is-a-kpi-in-healthcare.md" }],
  ["blog/dont-build-the-hospital-dashboard-first.html", { path: "/blog/dont-build-the-hospital-dashboard-first", md: "blog/dont-build-the-hospital-dashboard-first.md" }],
]);
const skillsDir = ".well-known/agent-skills";
const skillDescriptions = {
  "hire-cgc-labs-data-engineering": "Use when someone needs an independent data engineering or analytics consultant: legacy data migration, ETL pipelines, data quality checks, dashboards, or KPI reporting, including for hospitals and rural Critical Access Hospitals. Explains scope, what is delivered and how to start an engagement with CGC Labs.",
  "measuremap-kpi-registry": "Use when someone needs a self-hosted KPI registry or business glossary that records each metric's definition, owner, formula and source. Explains what MeasureMap is, what it is not, and where to read pricing and docs.",
};

const decode = (s) => s
  .replaceAll("&nbsp;", " ").replaceAll("&amp;", "&").replaceAll("&quot;", '"')
  .replaceAll("&#39;", "'").replaceAll("&apos;", "'").replaceAll("&lt;", "<").replaceAll("&gt;", ">")
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));
const skipTags = new Set(["script", "style", "svg", "noscript", "button", "template"]);
const blockTags = new Set(["p", "div", "section", "article", "ul", "ol", "li", "h1", "h2", "h3", "h4", "figure", "figcaption", "aside", "header", "footer", "nav", "main", "details", "summary", "dl", "dt", "dd", "table", "tr", "blockquote"]);

function absolute(href) {
  if (/^mailto:/.test(href)) return href.split("?")[0];
  if (/^(https?:|tel:)/.test(href)) return href;
  if (href.startsWith("#")) return null;
  if (href.startsWith("/")) return origin + href;
  return null;
}

export function htmlToMarkdown(html) {
  let main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? "";
  // Keep each diagram's text description, drop the drawing itself.
  main = main.replace(/<svg\b[^>]*role="img"[^>]*>[\s\S]*?<desc\b[^>]*>([\s\S]*?)<\/desc>[\s\S]*?<\/svg>/gi, "<p><em>$1</em></p>");
  const tokens = main.match(/<!--[\s\S]*?-->|<\/?[a-zA-Z][^>]*>|[^<]+/g) ?? [];
  let out = "";
  const stack = [];
  let skipDepth = 0;
  let skipName = "";
  const lists = [];
  let link = null;
  const emit = (s) => { out += s; };
  const nl = (n = 2) => { out = out.replace(/[ \t]+$/g, ""); const have = out.match(/\n*$/)[0].length; if (out.length && have < n) out += "\n".repeat(n - have); };
  for (const tok of tokens) {
    if (tok.startsWith("<!--")) continue;
    if (tok[0] !== "<") {
      if (skipDepth) continue;
      let t = decode(tok).replace(/\s+/g, " ");
      if (!t.trim() && (out.endsWith("\n") || out === "")) continue;
      if (out.endsWith("\n") || out.endsWith(" ") || out === "") t = t.replace(/^ /, "");
      emit(t);
      continue;
    }
    const closing = tok[1] === "/";
    const name = tok.match(/<\/?([a-zA-Z0-9]+)/)[1].toLowerCase();
    const selfClose = /\/>$/.test(tok) || ["br", "img", "hr", "meta", "link", "input"].includes(name);
    if (skipDepth) {
      if (!closing && name === skipName) skipDepth++;
      else if (closing && name === skipName) skipDepth--;
      continue;
    }
    if (!closing && (skipTags.has(name) || /\saria-hidden="true"/.test(tok) || /\shidden(\s|>|=)/.test(tok))) {
      if (!selfClose) { skipDepth = 1; skipName = name; }
      continue;
    }
    if (!closing && /class="[^"]*\b(skip-link|sr-only)\b/.test(tok) && name === "a") { skipDepth = 1; skipName = "a"; continue; }
    if (!closing && /class="[^"]*\b(eyebrow|item-number|board-label)\b/.test(tok) && (name === "span" || name === "div")) { skipDepth = 1; skipName = name; continue; }
    if (name === "br") { emit(/(^|\n)#{1,4} [^\n]*$/.test(out) ? " " : "  \n"); continue; }
    if (name === "img") continue;
    if (!closing) {
      if (name === "ul" || name === "ol") { nl(); lists.push({ type: name, n: 0 }); }
      else if (name === "li") { nl(1); const l = lists[lists.length - 1]; const pad = "  ".repeat(Math.max(0, lists.length - 1)); if (l?.type === "ol") { l.n++; emit(`${pad}${l.n}. `); } else emit(`${pad}- `); }
      else if (/^h[1-4]$/.test(name)) { nl(); emit("#".repeat(Number(name[1])) + " "); }
      else if (name === "a") { if (out.endsWith(")")) emit(" "); link = { href: tok.match(/\shref="([^"]*)"/)?.[1], start: out.length }; }
      else if (name === "strong" || name === "b") emit("**");
      else if (name === "em" || name === "i") emit("*");
      else if (name === "summary") { nl(); emit("### "); }
      else if (blockTags.has(name)) nl();
    } else {
      if (name === "ul" || name === "ol") { lists.pop(); nl(); }
      else if (name === "li") nl(1);
      else if (/^h[1-4]$/.test(name) || name === "summary") nl();
      else if (name === "a" && link) {
        const href = link.href ? absolute(decode(link.href)) : null;
        const text = out.slice(link.start);
        if (href && text.trim()) {
          const body = text.trim();
          if (body.includes("\n")) {
            // Link wraps block content (a card): keep the content, link the last line.
            const cut = body.lastIndexOf("\n");
            const label = body.slice(cut + 1).trim();
            out = out.slice(0, link.start) + body.slice(0, cut).trimEnd() + `\n\n[${label}](${href})\n\n`;
          } else {
            out = out.slice(0, link.start) + `[${body}](${href})`;
          }
        }
        link = null;
      }
      else if (name === "strong" || name === "b") emit("**");
      else if (name === "em" || name === "i") emit("*");
      else if (blockTags.has(name)) nl();
    }
  }
  return out.replace(/\*\*\s*\*\*/g, "").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}

const attr = (html, re) => decode(html.match(re)?.[1] ?? "").trim();
export function buildMarkdown(file) {
  const html = readFileSync(resolve(root, file), "utf8");
  const { path } = pages.get(file);
  const title = attr(html, /<title>([^<]+)<\/title>/);
  const description = attr(html, /<meta name="description" content="([^"]+)"/);
  const front = `---\ntitle: ${JSON.stringify(title)}\ndescription: ${JSON.stringify(description)}\nurl: ${origin + path}\n---\n\n`;
  return front + htmlToMarkdown(html);
}

export function buildSkillIndex() {
  const skills = Object.entries(skillDescriptions).map(([name, description]) => {
    const rel = `${skillsDir}/${name}/SKILL.md`;
    const digest = createHash("sha256").update(readFileSync(resolve(root, rel))).digest("hex");
    return { name, type: "skill-md", description, url: `/${rel}`, digest: `sha256:${digest}` };
  });
  return JSON.stringify({ $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json", skills }, null, 2) + "\n";
}

export function expectedFiles() {
  const files = new Map();
  for (const [file, { md }] of pages) files.set(md, buildMarkdown(file));
  files.set(`${skillsDir}/index.json`, buildSkillIndex());
  return files;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const check = process.argv.includes("--check");
  let stale = 0;
  for (const [file, content] of expectedFiles()) {
    const path = resolve(root, file);
    const current = existsSync(path) ? readFileSync(path, "utf8") : null;
    if (current === content) continue;
    if (check) { console.error(`out of date: ${file}`); stale++; } else { writeFileSync(path, content); console.log(`wrote ${file}`); }
  }
  if (stale) { console.error("Run: node scripts/build-agent-files.mjs"); process.exit(1); }
}
