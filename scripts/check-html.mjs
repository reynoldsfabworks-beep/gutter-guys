#!/usr/bin/env node
/**
 * Post-build check over every prerendered page in .next/server/app.
 * Runs automatically after `next build` (see package.json "build") and fails
 * the build when a page breaks a rule:
 *
 *  - every <script type="application/ld+json"> block is valid JSON with
 *    @context, and every node has an @type (top level or inside @graph)
 *  - the site-wide business entity (HomeAndConstructionBusiness) is present
 *  - exactly one <h1>
 *  - <html lang="en-US"> (each translated folder's own lang, such as
 *    "es-US" in /es, from config/languages.ts), a <title>, a meta
 *    description and a canonical link
 *  - no unfinished placeholders ("[YOUR", "TODO", "lorem") in the visible HTML
 *  - one consistent NAP everywhere, read from config/contact.ts: the phone
 *    is shown, and only ever as "(510) 371-4872"; the only email shown is
 *    the business email; the business JSON-LD has the same name, phone
 *    and email
 *  - every <img> has an alt attribute (empty alt only for decorative images)
 *  - every link that opens a new tab says so to screen readers
 *  - every translated page says calls and visits are in English
 *  - no page makes phones preload more font files than it needs: three
 *    (Rubik and two Barlow weights), plus one for the Hindi, Punjabi or
 *    Arabic letters on those pages. Next.js preloads every font made in a
 *    file a layout imports, so a language's font added to src/lib/fonts.ts
 *    would slow every English page (it did until Dec 18, 2026: 11 files,
 *    about 420 KB, before the headline could show)
 *
 * On Vercel it only reports: Vercel's own build adapter packages the pages
 * itself, so they may not be in .next/server/app, and the check already ran
 * on this code before it was pushed. Everywhere else a problem stops the
 * build.
 */
import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";

const root = join(process.cwd(), ".next/server/app");
const onVercel = Boolean(process.env.VERCEL);

/** Stops the build, except on Vercel, where it only reports. */
function stop(message) {
  if (onVercel) {
    console.warn(
      `${message}\ncheck-html: report only on Vercel; not stopping the deploy.`,
    );
    process.exit(0);
  }
  console.error(message);
  process.exit(1);
}
/** Name, phone and email, read from config/contact.ts (NAP). */
const businessSource = await readFile(
  join(process.cwd(), "config/contact.ts"),
  "utf8",
);
const NAME = businessSource.match(/^  name: "([^"]+)"/m)?.[1];
const PHONE = businessSource.match(/^    display: "([^"]+)"/m)?.[1];
const E164 = businessSource.match(/^    e164: "([^"]+)"/m)?.[1];
const EMAIL = businessSource.match(/^  email: "([^"]+)"/m)?.[1];
if (!NAME || !PHONE || !E164)
  stop("check-html: could not read the name and phone in config/contact.ts.");
const digits = E164.replace(/\D/g, "").slice(-10);
/** The same number written any other way: 510-371-4872, 510.371.4872... */
const otherPhone = new RegExp(
  `${digits.slice(0, 3)}[\\s.-]?${digits.slice(3, 6)}[\\s.-]?${digits.slice(6)}`,
);

/**
 * The translated folders and their <html lang>, read from
 * config/languages.ts so this script never falls out of step with it.
 */
const languagesSource = await readFile(
  join(process.cwd(), "config/languages.ts"),
  "utf8",
);
const htmlLangs = Object.fromEntries(
  [
    ...languagesSource.matchAll(/^  (\w+): \{[\s\S]*?htmlLang: "([^"]+)"/gm),
  ].map((m) => [m[1], m[2]]),
);
if (Object.keys(htmlLangs).length === 0)
  stop("check-html: could not read the languages in config/languages.ts.");

/** How each language says "(opens in a new tab)", from its words file. */
const newTabWords = ["new tab"];
for (const code of Object.keys(htmlLangs)) {
  const ui = await readFile(
    join(process.cwd(), "src/content", code, "ui.ts"),
    "utf8",
  ).catch(() => "");
  const words = ui.match(/newTab: "\(?([^")]+)\)?"/)?.[1];
  // React writes an apostrophe as &#x27; (French "s'ouvre").
  if (words) {
    const w = words.replace(/^（|）$/g, "");
    newTabWords.push(w, w.replaceAll("'", "&#x27;"));
  }
}

async function htmlFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await htmlFiles(p)));
    else if (entry.name.endsWith(".html")) out.push(p);
  }
  return out;
}

// Not real pages: fallback shells for dynamic routes ([slug].html) and the framework error pages.
const skip = (file) =>
  /\[.+\]\.html$/.test(file) ||
  file.endsWith("_global-error.html") ||
  file.endsWith("_not-found.html");

/** Pages that render notFound() at build are stored with status 404. */
async function isNotFound(file) {
  try {
    const meta = JSON.parse(
      await readFile(file.replace(/\.html$/, ".meta"), "utf8"),
    );
    return meta.status === 404;
  } catch {
    return false;
  }
}

/** Visible text only: drop scripts, styles and tags. */
function visibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ");
}

const failures = [];
let blocks = 0;
let pages = 0;

const files = await htmlFiles(root).catch(() => []);

for (const file of files) {
  if (skip(file) || (await isNotFound(file))) continue;
  pages += 1;
  const name = relative(root, file);
  const html = await readFile(file, "utf8");
  let hasBusiness = false;

  for (const match of html.matchAll(
    /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
  )) {
    blocks += 1;
    try {
      const data = JSON.parse(match[1]);
      for (const node of Array.isArray(data) ? data : [data]) {
        if (!node["@context"])
          failures.push(`${name}: JSON-LD block missing @context`);
        const nodes = Array.isArray(node["@graph"]) ? node["@graph"] : [node];
        for (const n of nodes) {
          if (!n["@type"]) failures.push(`${name}: JSON-LD node missing @type`);
          if (n["@type"] === "HomeAndConstructionBusiness" && n.telephone) {
            hasBusiness = true;
            if (n.name !== NAME || n.telephone !== E164)
              failures.push(
                `${name}: business JSON-LD name or phone differs from config (${n.name}, ${n.telephone})`,
              );
            if (EMAIL && n.email && n.email !== EMAIL)
              failures.push(
                `${name}: business JSON-LD email differs from config (${n.email})`,
              );
          }
        }
      }
    } catch (err) {
      failures.push(`${name}: invalid JSON-LD (${err.message})`);
    }
  }
  if (!hasBusiness)
    failures.push(`${name}: site-wide business JSON-LD missing`);

  const h1s = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (h1s !== 1)
    failures.push(`${name}: expected exactly one <h1>, found ${h1s}`);

  const folder = name.split(/[/.]/)[0];
  const lang = htmlLangs[folder] ?? "en-US";
  if (!new RegExp(`<html[^>]*lang="${lang}"`).test(html))
    failures.push(`${name}: <html lang="${lang}"> missing`);
  if (!/<title>[^<]{10,}<\/title>/.test(html))
    failures.push(`${name}: <title> missing or too short`);
  // Chinese says in 25 characters what takes 50 letters in English, and
  // Korean in about 30.
  const minDescription = lang.startsWith("zh")
    ? 25
    : lang.startsWith("ko")
      ? 30
      : 50;
  if (
    !new RegExp(
      `<meta name="description" content="[^"]{${minDescription},}"`,
    ).test(html)
  )
    failures.push(`${name}: meta description missing or too short`);
  if (!/<link rel="canonical" href="[^"]+"/.test(html))
    failures.push(`${name}: canonical link missing`);

  const text = visibleText(html);
  // The translated pages must say, before anyone calls, that we speak
  // English (the EnglishOnly note marks itself with data-english-only).
  if (lang !== "en-US" && !html.includes("data-english-only"))
    failures.push(`${name}: translated page without the English-only note`);
  for (const banned of ["[YOUR", "TODO", "Lorem", "lorem ipsum"]) {
    if (text.includes(banned))
      failures.push(
        `${name}: unfinished placeholder text "${banned}" on the page`,
      );
  }
  if (!html.includes(PHONE))
    failures.push(`${name}: phone number ${PHONE} not shown`);
  const odd = text.match(otherPhone);
  if (odd)
    failures.push(
      `${name}: phone written as "${odd[0]}"; write it as ${PHONE} everywhere`,
    );
  for (const email of text.match(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g) ?? []) {
    if (email !== EMAIL && !/@example\.(com|org)$/.test(email))
      failures.push(`${name}: email "${email}" is not the business email`);
  }

  for (const img of html.match(/<img\b[^>]*>/g) ?? []) {
    if (!/\salt="/.test(img))
      failures.push(`${name}: <img> without alt: ${img.slice(0, 80)}`);
  }
  for (const link of html.matchAll(
    /<a\b[^>]*target="_blank"[^>]*>([\s\S]*?)<\/a>/g,
  )) {
    if (
      !newTabWords.some((w) => link[0].toLowerCase().includes(w.toLowerCase()))
    )
      failures.push(
        `${name}: new-tab link without a "new tab" note: ${link[0].slice(0, 80)}`,
      );
    if (!/rel="[^"]*noopener/.test(link[0]))
      failures.push(`${name}: new-tab link without rel="noopener"`);
  }
}

if (pages === 0)
  stop("check-html: no prerendered pages found. Did `next build` run?");

/** Font files Next.js preloads, per route, from its build manifest. */
const fontManifest = await readFile(
  join(process.cwd(), ".next/server/next-font-manifest.json"),
  "utf8",
)
  .then((text) => JSON.parse(text).app ?? {})
  .catch(() => ({}));
const fontLimit = { "(hi)": 4, "(pa)": 4, "(ar)": 4 };
for (const [route, files] of Object.entries(fontManifest)) {
  const group = route.match(/\/src\/app\/(\([a-z]+\))\//)?.[1] ?? "";
  const limit = fontLimit[group] ?? 3;
  if (files.length > limit)
    failures.push(
      `${route}: preloads ${files.length} font files (at most ${limit}); move a language's font into its own file in src/lib, imported only by that language's layout, or give it preload: false`,
    );
}

if (failures.length > 0)
  stop(
    `check-html: ${failures.length} problem(s):\n- ${failures.join("\n- ")}`,
  );

console.log(`check-html: ${pages} pages, ${blocks} JSON-LD blocks, all valid.`);
