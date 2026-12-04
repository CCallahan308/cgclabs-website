// Notify IndexNow (Bing and partners, including ChatGPT search via Bing)
// of every URL in sitemap.xml. Dependency-free.
//
//   node scripts/ping-indexnow.mjs           # POST once
//   node scripts/ping-indexnow.mjs --wait    # wait for the live key file, then POST
//
// Optional env: INDEXNOW_HOST (default cgclabs.org), INDEXNOW_ENDPOINT
// (default https://api.indexnow.org/indexnow), WAIT_TIMEOUT_MS (default 480000).
import { readdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const host = process.env.INDEXNOW_HOST || "cgclabs.org";
const endpoint = process.env.INDEXNOW_ENDPOINT || "https://api.indexnow.org/indexnow";
const waitTimeoutMs = Number(process.env.WAIT_TIMEOUT_MS || 480_000);
const shouldWait = process.argv.includes("--wait");

function findKey() {
  const names = readdirSync(root).filter((name) => /^[a-f0-9]{8,128}\.txt$/i.test(name));
  if (names.length !== 1) {
    throw new Error(`Expected one IndexNow key file in the site root, found ${names.length}`);
  }
  const file = names[0];
  const key = readFileSync(resolve(root, file), "utf8").trim();
  if (key !== file.slice(0, -4)) {
    throw new Error(`IndexNow key file ${file} does not contain its own key`);
  }
  return { key, file, keyLocation: `https://${host}/${file}` };
}

function sitemapUrls() {
  const xml = readFileSync(resolve(root, "sitemap.xml"), "utf8");
  const urls = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((match) => match[1]);
  if (urls.length === 0) throw new Error("sitemap.xml listed no URLs");
  return urls;
}

async function waitForKeyFile(keyLocation, key) {
  const started = Date.now();
  let attempt = 0;
  let lastError = "not requested yet";
  while (Date.now() - started < waitTimeoutMs) {
    attempt += 1;
    try {
      const response = await fetch(keyLocation, { redirect: "follow", cache: "no-store" });
      const body = (await response.text()).trim();
      if (response.ok && body === key) {
        console.log(`Live key file ready after ${attempt} attempt(s): ${response.status} ${keyLocation}`);
        return response.status;
      }
      lastError = `${response.status} body=${body.slice(0, 80)}`;
    } catch (error) {
      lastError = error.message;
    }
    const elapsed = Date.now() - started;
    console.log(`Waiting for ${keyLocation} (${lastError}); ${Math.round(elapsed / 1000)}s elapsed`);
    await new Promise((resolveWait) => setTimeout(resolveWait, 10_000));
  }
  throw new Error(`Timed out after ${waitTimeoutMs}ms waiting for ${keyLocation}: ${lastError}`);
}

async function ping({ key, keyLocation, urls }) {
  const payload = { host, key, keyLocation, urlList: urls };
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });
  const text = await response.text();
  console.log(`IndexNow POST ${endpoint} -> HTTP ${response.status} ${response.statusText}`);
  if (text.trim()) console.log(text.trim());
  console.log(`Submitted ${urls.length} URL(s) for ${host}`);
  // 200 = OK, 202 = Accepted; both count as success.
  if (response.status !== 200 && response.status !== 202) {
    process.exitCode = 1;
  }
  return response.status;
}

const { key, keyLocation } = findKey();
const urls = sitemapUrls();
if (shouldWait) await waitForKeyFile(keyLocation, key);
await ping({ key, keyLocation, urls });
