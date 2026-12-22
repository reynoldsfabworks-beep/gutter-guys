#!/usr/bin/env node
/**
 * Weekly health check of the live site. Run it any time:
 *
 *   npm run live-check
 *   SITE_URL=https://preview-address.vercel.app npm run live-check
 *
 * Without a browser it checks, for every page in the sitemap:
 * - the page loads (HTTP 200), is not marked noindex, and its canonical
 *   link points at itself;
 * - every link, image and script on it loads, and every #anchor exists;
 * - robots.txt is there and names the sitemap.
 *
 * With Playwright's Chromium installed (in the cloud sessions it is), it
 * also opens every page at phone width (390 px) and checks:
 * - accessibility problems found by axe-core;
 * - sideways scrolling;
 * - JavaScript errors.
 *
 * BROWSER=0 skips the browser checks.
 *
 * It exits with 1 when it finds a problem, so it can run on a schedule.
 * It only reads the site; it changes nothing. It sends a few requests at a
 * time: Vercel's bot protection shows a "Security Checkpoint" page to a
 * machine that asks for too much at once. When that happens the script
 * says so and stops, because those pages are not the site's own; run it
 * again later.
 */

import { createRequire } from "node:module";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const base = (process.env.SITE_URL || "https://www.thegutter-guys.com").replace(
  /\/+$/,
  "",
);
const width = Number(process.env.WIDTH || 390);
const problems = [];
const problem = (kind, where, detail = "") =>
  problems.push({ kind, where, detail });
let checkpoint = false;
const isCheckpoint = (headers) =>
  /challenge|deny/i.test(headers.get("x-vercel-mitigated") || "");

// ---------------------------------------------------------------- fetch checks
const robots = await fetch(`${base}/robots.txt`);
const robotsText = robots.ok ? await robots.text() : "";
if (!robots.ok) problem("robots.txt", "/robots.txt", `HTTP ${robots.status}`);
else if (!/sitemap:/i.test(robotsText))
  problem("robots.txt", "/robots.txt", "does not name the sitemap");

const sitemap = await fetch(`${base}/sitemap.xml`);
if (!sitemap.ok) {
  console.error(`Could not read ${base}/sitemap.xml (HTTP ${sitemap.status}).`);
  process.exit(1);
}
const siteUrls = [
  ...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g),
].map((m) => m[1].trim());
const pages = siteUrls.map((u) => new URL(u).pathname);
const sitemapOrigin = siteUrls.length ? new URL(siteUrls[0]).origin : base;

const status = new Map();
const html = new Map();
async function get(path) {
  if (status.has(path)) return status.get(path);
  let s;
  try {
    const r = await fetch(base + path, { redirect: "manual" });
    s = r.status;
    if (isCheckpoint(r.headers)) checkpoint = true;
    if ([403, 429].includes(s)) {
      if (/security checkpoint/i.test(await r.text())) checkpoint = true;
      status.set(path, s);
      return s;
    }
    if (s === 200 && (r.headers.get("content-type") || "").includes("html"))
      html.set(path, await r.text());
    else await r.arrayBuffer().catch(() => {});
  } catch (e) {
    s = `error: ${e.message}`;
  }
  status.set(path, s);
  return s;
}
async function inBatches(list, fn, size = 6) {
  for (let i = 0; i < list.length && !checkpoint; i += size)
    await Promise.all(list.slice(i, i + size).map(fn));
}

await inBatches(pages, get);

const targets = new Map();
for (const path of pages) {
  const s = status.get(path);
  if (s !== 200) {
    problem("page does not load", path, `HTTP ${s}`);
    continue;
  }
  const h = html.get(path) || "";
  if (/<meta[^>]+name="robots"[^>]+noindex/i.test(h))
    problem("page says noindex", path);
  const canonical = h.match(
    /<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i,
  )?.[1];
  if (!canonical) problem("no canonical link", path);
  else if (
    canonical.replace(/\/$/, "") !== (sitemapOrigin + path).replace(/\/$/, "")
  )
    problem("canonical points elsewhere", path, canonical);
  for (const m of h.matchAll(/(?:href|src)="([^"]+)"/g)) {
    let u = m[1].replace(/&amp;/g, "&");
    if (u.startsWith(sitemapOrigin)) u = u.slice(sitemapOrigin.length) || "/";
    else if (u.startsWith(base)) u = u.slice(base.length) || "/";
    else if (/^(https?:|mailto:|tel:|sms:|data:|javascript:|\/\/)/.test(u))
      continue;
    const url = new URL(u, base + path);
    const key = url.pathname + url.search;
    if (!targets.has(key)) targets.set(key, []);
    targets.get(key).push([path, url.hash]);
  }
}
const keys = [...targets.keys()];
await inBatches(keys, get);
if (checkpoint) stopForCheckpoint();
const seenAnchors = new Set();
for (const [key, refs] of targets) {
  const s = status.get(key);
  if (s !== 200) {
    problem(
      "broken link",
      key,
      `HTTP ${s}, linked from ${refs[0][0]}${refs.length > 1 ? ` and ${refs.length - 1} more` : ""}`,
    );
    continue;
  }
  const page = html.get(key.split("?")[0]);
  for (const [from, hash] of refs) {
    if (!hash || hash.length < 2 || !page) continue;
    const id = decodeURIComponent(hash.slice(1));
    if (page.includes(`id="${id}"`) || seenAnchors.has(key + hash)) continue;
    seenAnchors.add(key + hash);
    problem("missing #anchor", key + hash, `linked from ${from}`);
  }
}
console.log(`${pages.length} pages, ${keys.length} link targets checked.`);

// ---------------------------------------------------------------- browser checks
function stopForCheckpoint() {
  console.log(
    `Vercel's Security Checkpoint answered instead of the site, because this machine sent too many requests. ` +
      `That is not a problem with the site. Run the check again in an hour or so.`,
  );
  process.exit(2);
}

let chromium;
let axeSource;
if (process.env.BROWSER === "0")
  console.log("BROWSER=0, so the phone-width checks were skipped.");
else
  try {
    ({ chromium } = require("playwright"));
    axeSource = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
  } catch {
    console.log(
      "Playwright or axe-core is not installed here, so the phone-width checks were skipped.",
    );
  }
if (chromium && axeSource) {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width, height: 844 },
  });
  let next = 0;
  const worker = async () => {
    while (next < pages.length && !checkpoint) {
      const path = pages[next++];
      if (status.get(path) !== 200) continue;
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message.slice(0, 160)));
      try {
        const res = await page.goto(base + path, {
          waitUntil: "load",
          timeout: 60000,
        });
        if (
          res &&
          (isCheckpoint(new Headers(await res.allHeaders())) ||
            ([403, 429].includes(res.status()) &&
              /security checkpoint/i.test(await page.title())))
        ) {
          checkpoint = true;
          break;
        }
        await page.waitForTimeout(400);
        await page.addScriptTag({ content: axeSource });
        const r = await page.evaluate(async () => {
          const res = await axe.run(document, { resultTypes: ["violations"] });
          const doc = document.documentElement;
          return {
            violations: res.violations.map(
              (v) =>
                `${v.id} (${v.nodes.length}): ${v.nodes[0]?.target.join(" ").slice(0, 80)}`,
            ),
            sideways:
              doc.scrollWidth > doc.clientWidth + 1
                ? doc.scrollWidth - doc.clientWidth
                : 0,
          };
        });
        for (const v of r.violations) problem("accessibility", path, v);
        if (r.sideways)
          problem(
            "sideways scroll",
            path,
            `${r.sideways}px wider than a ${width}px phone`,
          );
        for (const e of errors) problem("JavaScript error", path, e);
      } catch (e) {
        problem("page failed in the browser", path, e.message.slice(0, 160));
      }
      await page.close();
    }
  };
  await Promise.all([worker(), worker()]);
  await browser.close();
  if (checkpoint) stopForCheckpoint();
  console.log(`${pages.length} pages opened at ${width}px with axe-core.`);
}

// ---------------------------------------------------------------- report
if (problems.length === 0) {
  console.log(`All clear on ${base}.`);
} else {
  console.log(
    `\n${problems.length} problem${problems.length === 1 ? "" : "s"} on ${base}:`,
  );
  for (const p of problems.slice(0, 200))
    console.log(`- ${p.kind}: ${p.where}${p.detail ? ` (${p.detail})` : ""}`);
  if (problems.length > 200)
    console.log(`...and ${problems.length - 200} more.`);
  process.exitCode = 1;
}
