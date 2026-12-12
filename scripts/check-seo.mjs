import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createHash } from "node:crypto";
import { expectedFiles } from "./build-agent-files.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const origin = "https://cgclabs.org";
const pages = new Map([
  ["index.html", "/"],
  ["data-engineering.html", "/data-engineering"],
  ["analytics.html", "/analytics"],
  ["hire-a-data-engineer.html", "/hire-a-data-engineer"],
  ["healthcare-data-engineering.html", "/healthcare-data-engineering"],
  ["rural-hospital-analytics.html", "/rural-hospital-analytics"],
  ["website.html", "/website"],
  ["about.html", "/about"],
  ["contact.html", "/contact"],
  ["privacy.html", "/privacy"],
  ["cookies.html", "/cookies"],
  ["blog/index.html", "/blog"],
  ["blog/how-to-hire-a-data-engineer.html", "/blog/how-to-hire-a-data-engineer"],
  ["blog/how-to-cut-a-hospital-measure-list.html", "/blog/how-to-cut-a-hospital-measure-list"],
  ["blog/what-is-a-kpi-in-healthcare.html", "/blog/what-is-a-kpi-in-healthcare"],
  ["blog/dont-build-the-hospital-dashboard-first.html", "/blog/dont-build-the-hospital-dashboard-first"],
]);
const read = (file) => readFileSync(resolve(root, file), "utf8");
const decodeEntities = (value) => value
  .replaceAll("&amp;", "&")
  .replaceAll("&quot;", '"')
  .replaceAll("&#39;", "'")
  .replaceAll("&apos;", "'")
  .replaceAll("&lt;", "<")
  .replaceAll("&gt;", ">");
const visibleText = (html) => decodeEntities(html
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
  .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
  .replace(/<[^>]+>/g, " ")
  .replaceAll("&nbsp;", " "))
  .replace(/\s+/g, " ")
  .trim();
const schema = (file) => {
  const blocks = [...read(file).matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.equal(blocks.length, 1, `${file}: expected one structured data block`);
  return JSON.parse(blocks[0][1]);
};

for (const [file, path] of pages) {
  test(`${file}: canonical, social URL, metadata, and heading`, () => {
    const html = read(file);
    assert.equal(html.match(/<link rel="canonical" href="([^"]+)"/)?.[1], origin + path);
    assert.equal(html.match(/<meta property="og:url" content="([^"]+)"/)?.[1], origin + path);
    assert.match(html, /<title>[^<]+<\/title>/);
    assert.match(html, /<meta name="description" content="[^"]+"/);
    assert.equal([...html.matchAll(/<h1\b/g)].length, 1);
    assert.doesNotMatch(html, /<meta[^>]+(?:noindex|nofollow)/i);
    const page = schema(file)["@graph"]?.find((node) => node["@type"] === "WebPage" || node["@type"] === "AboutPage");
    assert.ok(page, `${file}: WebPage structured data missing`);
    const organization = schema(file)["@graph"].find((node) => node["@type"] === "Organization");
    assert.equal(organization?.email, "christian.g.callahan@cgclabs.org", `${file}: organization contact email is stale`);
    assert.equal(organization?.telephone, "+1-516-366-0716", `${file}: organization telephone is missing`);
    assert.equal(organization?.address?.streetAddress, undefined, `${file}: public street address must stay hidden`);
    if (file === "blog/dont-build-the-hospital-dashboard-first.html" || file === "blog/how-to-cut-a-hospital-measure-list.html") {
      assert.equal(organization?.address, undefined, `${file}: organization address must stay off this article`);
    } else {
      assert.equal(organization?.address?.addressLocality, "McCook", `${file}: organization locality is missing`);
      assert.equal(organization?.address?.addressRegion, "NE", `${file}: organization region is missing`);
    }
    assert.equal(page.url, origin + path);
    assert.equal(page.name, decodeEntities(html.match(/<title>([^<]+)<\/title>/)[1]));
    assert.equal(page.description, decodeEntities(html.match(/<meta name="description" content="([^"]+)"/)[1]));
  });
}

test("each public page has a distinct title and description", () => {
  const titles = [];
  const descriptions = [];
  for (const [file] of pages) {
    const html = read(file);
    titles.push(decodeEntities(html.match(/<title>([^<]+)<\/title>/)?.[1] ?? "").trim());
    descriptions.push(decodeEntities(html.match(/<meta name="description" content="([^"]+)"/)?.[1] ?? "").trim());
  }
  assert.ok(titles.every(Boolean));
  assert.ok(descriptions.every(Boolean));
  assert.equal(new Set(titles).size, pages.size);
  assert.equal(new Set(descriptions).size, pages.size);
});

test("published bookmark targets remain available and IDs are unique", () => {
  const bookmarks = new Map([
    ["index.html", ["practices", "method", "operator"]],
    ["data-engineering.html", ["work", "standard"]],
    ["analytics.html", ["deliver", "method", "proof", "pricing", "firms"]],
    ["website.html", ["build", "own"]],
  ]);
  for (const [file] of pages) {
    const ids = [...read(file).matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
    assert.equal(new Set(ids).size, ids.length, `${file}: duplicate ID makes bookmark behavior ambiguous`);
    for (const id of ["main", "drawer", ...(bookmarks.get(file) ?? [])]) {
      assert.ok(ids.includes(id), `${file}: published #${id} bookmark removed`);
    }
  }
});

test("analytics retains its diagnostic and retainer prices and payment terms", () => {
  const text = visibleText(read("analytics.html"));
  assert.match(text, /\$\s*8,500\b/);
  assert.match(text, /30-Day Diagnostic/i);
  assert.match(text, /\$\s*7,500\s*\/mo\b/);
  assert.match(text, /Credited in full against month 1 of a retainer signed within 90 days\./i);
  assert.match(text, /No initiation fee\./i);
  assert.match(text, /One-month initial term, then month-to-month with 30 days notice\./i);
  const pricePages = new Set(["analytics.html", "hire-a-data-engineer.html", "healthcare-data-engineering.html", "rural-hospital-analytics.html", "blog/what-is-a-kpi-in-healthcare.html", "blog/how-to-hire-a-data-engineer.html", "blog/dont-build-the-hospital-dashboard-first.html", "blog/how-to-cut-a-hospital-measure-list.html"]);
  for (const [file] of pages) {
    if (file === "contact.html") {
      const allowed = /^\$\s*(?:8,500|125)\b/;
      for (const [price] of visibleText(read(file)).matchAll(/\$\s*[\d,]+/g)) {
        assert.match(price, allowed, `${file}: unexpected price ${price}`);
      }
      continue;
    }
    if (file === "about.html") {
      // The About page states the prior-role figures as "$150K" and "$10K-per-year" and carries no other prices.
      const prices = [...visibleText(read(file)).matchAll(/\$\s*\d[\d,]*K?/g)].map(([price]) => price);
      assert.deepEqual(prices.sort(), ["$10K", "$150K"], `${file}: unexpected price`);
      continue;
    }
    if (!pricePages.has(file)) assert.doesNotMatch(visibleText(read(file)), /\$\s*\d/, `${file}: price outside analytics`);
  }
  // Service pages may repeat only the locked analytics prices, the $125 hourly rate, the MeasureMap
  // price ($12,500 one-time per deployment plus $125 per seat per month), and the prior-role figures.
  const allowed = /^\$\s*(?:8,500|7,500|150,000|10,000|150|125|12,500)\b/;
  for (const file of [...pricePages].filter((name) => name !== "analytics.html")) {
    if (file === "blog/what-is-a-kpi-in-healthcare.html") {
      // The article states the prior-role figures as "$150K" and "$10K-per-year" and carries no other prices.
      const prices = [...visibleText(read(file)).matchAll(/\$\s*\d[\d,]*K?/g)].map(([price]) => price);
      assert.deepEqual(prices.sort(), ["$10K", "$150K"], `${file}: unexpected price`);
      continue;
    }
    if (file === "blog/how-to-cut-a-hospital-measure-list.html") {
      // Locked prices only: the $8,500 diagnostic and the $7,500 monthly retainer.
      const prices = new Set([...visibleText(read(file)).matchAll(/\$\s*\d(?:[\d,]*\d)?K?/g)].map(([price]) => price));
      assert.deepEqual([...prices].sort(), ["$7,500", "$8,500"], `${file}: unexpected price`);
      continue;
    }
    if (file === "blog/how-to-hire-a-data-engineer.html") {
      // The hiring guide states the prior-role figures as "$150K" and "$10K-per-year" and the locked CGC Labs prices, with no other prices.
      const prices = new Set([...visibleText(read(file)).matchAll(/\$\s*\d(?:[\d,]*\d)?K?/g)].map(([price]) => price));
      assert.deepEqual([...prices].sort(), ["$10K", "$125", "$150K", "$7,500", "$8,500"], `${file}: unexpected price`);
      continue;
    }
    if (file === "blog/dont-build-the-hospital-dashboard-first.html") {
      // Prior-role figures are "$150K" and "$10K". Locked prices are the $8,500 diagnostic and the $125 hourly rate.
      const prices = new Set([...visibleText(read(file)).matchAll(/\$\s*\d(?:[\d,]*\d)?K?/g)].map(([price]) => price));
      assert.deepEqual([...prices].sort(), ["$10K", "$125", "$150K", "$8,500"], `${file}: unexpected price`);
      continue;
    }
    for (const [price] of visibleText(read(file)).matchAll(/\$\s*[\d,]+/g)) assert.match(price, allowed, `${file}: unexpected price ${price}`);
  }
});

test("service pages carry the hourly rate in copy, FAQ, and Service offers, with no portfolio or GitHub references", () => {
  for (const file of ["hire-a-data-engineer.html", "healthcare-data-engineering.html", "rural-hospital-analytics.html"]) {
    const html = read(file);
    assert.match(visibleText(html), /\$\s*125 per hour/i, `${file}: hourly rate missing`);
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"];
    const service = graph.find((node) => node["@type"] === "Service");
    const prices = (service?.offers ?? []).map((offer) => Number(offer.price ?? offer.priceSpecification?.price));
    assert.deepEqual(prices.sort((a, b) => a - b), [125, 7500, 8500], `${file}: Service offers are stale`);
    assert.doesNotMatch(html, /christiangcallahan\.tech|github\.com|NY SPARCS|DuckDB|Parquet/i, `${file}: portfolio or GitHub reference`);
  }
  assert.match(visibleText(read("hire-a-data-engineer.html")), /How much does it cost to hire a data engineer\?/);
});

test("MeasureMap pricing is current and portfolio links are absent in the model files", () => {
  for (const file of ["llms.txt", "llms-full.txt"]) {
    const text = read(file);
    assert.match(text, /\$12,500 one-time per deployment plus \$125 per seat per month/, `${file}: MeasureMap price missing`);
    assert.doesNotMatch(text, /\$15,000|25,000|christiangcallahan\.tech|github\.com/i, `${file}: stale price or portfolio link`);
  }
  assert.match(visibleText(read("rural-hospital-analytics.html")), /\$12,500 one-time per deployment plus \$125 per seat per month/);
});

test("homepage retains contract data engineering, BI, and the MeasureMap product", () => {
  const html = read("index.html");
  const text = visibleText(html);
  assert.match(text, /contract data engineer and BI analyst/i);
  assert.match(text, /pipelines/i);
  assert.match(text, /MeasureMap/);
  assert.match(html, /class="feature-service" href="\/data-engineering"/);
  assert.match(html, /href="https:\/\/measuremap\.cgclabs\.org\/"/);
  assert.match(text, /metric definitions, owners, formulas, and source references/i);
});

test("historical outcome figures retain their original work context", () => {
  for (const page of ["index.html", "data-engineering.html"]) {
    assert.doesNotMatch(visibleText(read(page)), /\b(?:4\s*(?:years?|yr)|four years)\b/i);
  }
  const engineering = visibleText(read("data-engineering.html"));
  assert.match(engineering, /a rural Critical Access Hospital in the Midwestern US/i);
  assert.match(engineering, /\b200\s*\+/);
  assert.match(engineering, /\b(?:0|zero)\s+missed\b/i);
  assert.match(engineering, /Veradigm/i);
  assert.match(engineering, /Paragon/i);
  assert.match(engineering, /Altera/i);
  const analytics = visibleText(read("analytics.html"));
  assert.match(analytics, /a rural Critical Access Hospital in the Midwestern US/i);
  assert.match(analytics, /\b22(?:\s*(?:point|pt)|-point)\b/i);
  assert.match(analytics, /\b(?:eleven|11) months\b/i);
  assert.match(analytics, /\b75\s*th\b/i);
  assert.match(analytics, /\$\s*(?:150,000|150\s*K)\b/i);
  assert.match(analytics, /\$\s*(?:10,000|10\s*K)\b/i);
  assert.match(analytics, /\b200\s*\+/);
});

test("robots advertises the sitemap and allows public crawling", () => {
  const robots = read("robots.txt");
  assert.match(robots, /^User-agent: \*$/m);
  assert.match(robots, /^Allow: \/$/m);
  assert.match(robots, /^Sitemap: https:\/\/cgclabs\.org\/sitemap\.xml$/m);
  // Only Bytespider is blocked; every other group allows the whole site.
  assert.doesNotMatch(robots.replace(/User-agent: Bytespider\nDisallow: \//, ""), /^Disallow:\s*\//m);
});

test("sitemap lists each canonical public URL once", () => {
  const xml = read("sitemap.xml");
  assert.match(xml, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.deepEqual(urls.sort(), [...pages.values()].map((path) => origin + path).sort());
});

test("organization, website, and service structured data agree", () => {
  const home = schema("index.html");
  assert.equal(home["@context"], "https://schema.org");
  const organization = home["@graph"].find((node) => node["@type"] === "Organization");
  const website = home["@graph"].find((node) => node["@type"] === "WebSite");
  assert.equal(organization["@id"], origin + "/#organization");
  assert.equal(organization.url, origin + "/");
  assert.equal(website.publisher["@id"], organization["@id"]);
  const serviceSchema = schema("data-engineering.html");
  assert.equal(serviceSchema["@context"], "https://schema.org");
  const service = serviceSchema["@graph"]?.find((node) => node["@type"] === "Service") ?? serviceSchema;
  assert.equal(service["@type"], "Service");
  assert.equal(service.url, origin + pages.get("data-engineering.html"));
  assert.equal(service.provider["@id"], organization["@id"]);
});

test("analytics provides contextual product and metric-definition links", () => {
  const html = read("analytics.html");
  assert.match(html, /href="https:\/\/measuremap\.cgclabs\.org\/"/);
  assert.match(html, /href="https:\/\/measuremap\.cgclabs\.org\/#product"/);
});

test("local links, resources, and fragment targets exist", () => {
  for (const [file] of pages) {
    for (const match of read(file).matchAll(/(?:href|src)="([^"]+)"/g)) {
      const raw = match[1];
      if (/^[a-z][a-z0-9+.-]*:/i.test(raw) || raw.startsWith("//")) continue;
      const target = new URL(raw, `${origin}/${file}`);
      const path = decodeURIComponent(target.pathname);
      const targetFile = path === "/" ? "index.html" : path.slice(1);
      const resolvedFile = existsSync(resolve(root, targetFile)) ? targetFile : `${targetFile}.html`;
      assert.ok(existsSync(resolve(root, resolvedFile)), `${file}: missing target ${raw}`);
      if (target.hash) {
        const id = decodeURIComponent(target.hash.slice(1));
        assert.ok([...read(resolvedFile).matchAll(/\bid="([^"]+)"/g)].some((entry) => entry[1] === id), `${file}: missing fragment ${raw}`);
      }
    }
  }
});

test("robots.txt declares Content Signals for every crawler group except the blocked one", () => {
  const groups = read("robots.txt").split(/\n\s*\n/).filter((block) => /^User-agent:/m.test(block));
  assert.ok(groups.length >= 4);
  for (const group of groups) {
    if (/^User-agent: Bytespider$/m.test(group)) continue;
    assert.match(group, /^Content-Signal: search=yes, ai-input=yes, ai-train=yes$/m);
  }
});

test("Markdown twins and the agent skills index are up to date (run scripts/build-agent-files.mjs)", () => {
  for (const [file, content] of expectedFiles()) {
    assert.ok(existsSync(resolve(root, file)), `${file}: missing`);
    assert.equal(read(file), content, `${file}: out of date`);
  }
});

test("agent skills index digests match the SKILL.md files and skills name no API or MCP endpoint", () => {
  const index = JSON.parse(read(".well-known/agent-skills/index.json"));
  assert.equal(index.$schema, "https://schemas.agentskills.io/discovery/0.2.0/schema.json");
  assert.ok(index.skills.length >= 1);
  for (const skill of index.skills) {
    assert.match(skill.name, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.equal(skill.type, "skill-md");
    const body = read(skill.url.slice(1));
    assert.equal(skill.digest, "sha256:" + createHash("sha256").update(readFileSync(resolve(root, skill.url.slice(1)))).digest("hex"));
    assert.match(body, new RegExp(`^name: ${skill.name}$`, "m"));
    assert.doesNotMatch(body, /\$\s*\d|christiangcallahan\.tech|github\.com|[\u2013\u2014]/, `${skill.name}: price, portfolio link or dash`);
  }
});

test("vercel.json serves Markdown twins as text/markdown and sends discovery Link headers", () => {
  const config = JSON.parse(read("vercel.json"));
  assert.equal(config.rewrites, undefined, "Vercel rewrites cannot override static files; Markdown negotiation lives in Cloudflare (see RUNBOOK.md)");
  const headers = config.headers.flatMap((rule) => rule.headers.map((header) => [rule.source, header.key, header.value, rule.has]));
  assert.ok(headers.every(([, , , has]) => !has), "no conditional header rules that could relabel HTML");
  assert.ok(headers.some(([source, key, value]) => source === "/" && key === "Vary" && value === "Accept"));
  assert.ok(headers.some(([source, key, value]) => source === "/" && key === "Link" && value.includes('rel="describedby"')));
  assert.ok(headers.some(([source, key, value]) => source === "/(.*)\\.md" && key === "Content-Type" && value.startsWith("text/markdown")));
  assert.ok(headers.some(([source, key, value]) => source === "/(.*)\\.md" && key === "Vary" && value === "Accept"));
});

test("homepage, nav, and footer link to the service and focus pages", () => {
  const needed = [
    "/data-engineering",
    "/analytics",
    "/hire-a-data-engineer",
    "/healthcare-data-engineering",
    "/rural-hospital-analytics",
  ];
  for (const [file] of pages) {
    const html = read(file);
    const nav = html.match(/<ul class="nav-links">([\s\S]*?)<\/ul>/)?.[1] ?? "";
    const drawer = html.match(/<ul class="drawer-links">([\s\S]*?)<\/ul>/)?.[1] ?? "";
    const footer = html.match(/<footer class="footer">([\s\S]*?)<\/footer>/)?.[1] ?? "";
    for (const path of needed) {
      const href = `href="${path}"`;
      assert.match(nav, new RegExp(href.replaceAll("/", "\\/")), `${file}: nav missing ${path}`);
      assert.match(drawer, new RegExp(href.replaceAll("/", "\\/")), `${file}: drawer missing ${path}`);
      assert.match(footer, new RegExp(href.replaceAll("/", "\\/")), `${file}: footer missing ${path}`);
    }
  }
  const home = read("index.html");
  const main = home.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? "";
  for (const path of needed) {
    assert.match(main, new RegExp(`href="${path.replaceAll("/", "\\/")}"`), `index.html main missing ${path}`);
  }
});

test("sitemap lastmod dates are present and valid", () => {
  const xml = read("sitemap.xml");
  const dates = [...xml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((match) => match[1]);
  assert.equal(dates.length, pages.size);
  for (const date of dates) {
    assert.match(date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(!Number.isNaN(Date.parse(`${date}T00:00:00Z`)), `invalid lastmod ${date}`);
  }
});

test("IndexNow key file is present at the site root and matches its filename", () => {
  const names = readdirSync(root).filter((name) => /^[a-f0-9]{8,128}\.txt$/i.test(name));
  assert.equal(names.length, 1, "expected one IndexNow key file in the site root");
  const key = names[0].slice(0, -4);
  assert.equal(read(names[0]).trim(), key);
  const config = JSON.parse(read("vercel.json"));
  const sources = config.headers.map((rule) => rule.source).join("\n");
  assert.match(sources, new RegExp(key.replaceAll(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\.txt"));
});

test("Wyoming virtual office address is absent from public pages and model files", () => {
  const files = [...pages.keys(), "llms.txt", "llms-full.txt", "privacy.md", "contact.md", "index.md"];
  for (const file of files) {
    const body = read(file);
    assert.doesNotMatch(body, /Gould|Sheridan|82801|\bWY\b|Wyoming/i, `${file}: Wyoming virtual office address remains`);
  }
});

test("every public page has a 1200x630 link preview image under 200 KB and complete social tags", () => {
  const slugs = new Set();
  for (const [file, path] of pages) {
    const html = read(file);
    const og = (name) => html.match(new RegExp(`<meta property="og:${name}" content="([^"]+)"`))?.[1];
    const tw = (name) => html.match(new RegExp(`<meta name="twitter:${name}" content="([^"]+)"`))?.[1];
    const image = og("image");
    assert.match(image ?? "", /^https:\/\/cgclabs\.org\/og\/[a-z0-9-]+\.png$/, `${file}: og:image must be an absolute https URL under /og/`);
    assert.ok(!slugs.has(image), `${file}: og:image is shared with another page`);
    slugs.add(image);
    const local = resolve(root, image.replace(origin + "/", ""));
    assert.ok(existsSync(local), `${file}: ${image} is missing`);
    const bytes = readFileSync(local);
    assert.equal(bytes.readUInt32BE(16), 1200, `${file}: image width`);
    assert.equal(bytes.readUInt32BE(20), 630, `${file}: image height`);
    assert.ok(bytes.length < 200 * 1024, `${file}: image is ${bytes.length} bytes`);
    assert.equal(og("image:width"), "1200");
    assert.equal(og("image:height"), "630");
    assert.ok(og("image:alt"), `${file}: og:image:alt missing`);
    assert.ok(og("title") && og("description") && og("type") && og("url"), `${file}: core og tags missing`);
    assert.equal(tw("card"), "summary_large_image", `${file}: twitter:card`);
    assert.equal(tw("image"), image, `${file}: twitter:image`);
  }
});
