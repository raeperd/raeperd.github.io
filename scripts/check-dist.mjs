// Checks the built site's internal references without network access.
import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";

const SITE = "https://raeperd.github.io";
const OTHER_PAGES_SITE = /^\/nextjs-paper(\/|$)/; // Deployed from its own repository
const KNOWN_MISSING_IMAGE = "/nano.png"; // Default og:image; delete this exception once Head.astro has a real image

const dist = process.argv[2] ?? "dist";
// Look names up in a set because GitHub Pages is case-sensitive and macOS is not
const files = new Set(
  readdirSync(dist, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(dist, join(entry.parentPath, entry.name))),
);
const pages = new Map([...files].filter((file) => file.endsWith(".html")).map((file) => [file, parseTags(file)]));
const errors = new Set();
let checked = 0;
let ignored = 0;

for (const [page, tags] of pages) {
  const base = page.replace(/index\.html$/, "");
  for (const tag of tags) {
    const srcset = tag.srcset?.split(/,\s+/).map((candidate) => candidate.trim().split(/\s/)[0]) ?? [];
    for (const ref of [tag.href, tag.src, tag.poster, ...srcset]) {
      if (ref !== undefined) check(page, ref, base);
    }
    if (/^(og|twitter):(image|url)$/.test(tag.property ?? tag.name)) {
      if (tag.content === SITE + KNOWN_MISSING_IMAGE && !files.has(KNOWN_MISSING_IMAGE.slice(1))) ignored++;
      else check(page, tag.content, base);
    }
  }
}

const feed = checkAll("rss.xml", /<link>([^<]+)/g);
for (const page of pages.keys()) {
  if (/^(blog|projects)\/.+\/index\.html$/.test(page) && !feed.includes(page)) errors.add(`rss.xml: no item for ${page}`);
}
for (const sitemap of checkAll("sitemap-index.xml", /<loc>([^<]+)/g)) {
  if (sitemap) checkAll(sitemap, /<loc>([^<]+)/g);
}
checkAll("robots.txt", /^Sitemap:\s*(\S+)/gm);

for (const error of errors) console.error(error);
if (ignored > 0) console.warn(`Ignored ${ignored} known references to ${KNOWN_MISSING_IMAGE}`);
console.log(`Checked ${checked} internal references on ${pages.size} pages: ${errors.size} errors`);
process.exitCode = errors.size > 0 ? 1 : 0;

function parseTags(file) {
  const html = readFileSync(join(dist, file), "utf8").replace(/<!--.*?-->|(?<=<(script|style)\b[^>]*>).*?(?=<\/\1>)/gs, "");
  return [...html.matchAll(/<[a-z][\w-]*((?:"[^"]*"|'[^']*'|[^"'>])*)>/gi)].map(([, attributes]) =>
    Object.fromEntries(
      [...attributes.matchAll(/([^\s=]+)=(?:"([^"]*)"|'([^']*)'|([^\s"']+))/g)].map(([, name, ...values]) => [
        name,
        values.find((value) => value !== undefined).replace(/&(amp|#38|#x26);/gi, "&"),
      ]),
    ),
  );
}

function checkAll(file, pattern) {
  const refs = files.has(file) ? [...readFileSync(join(dist, file), "utf8").matchAll(pattern)] : [];
  if (refs.length === 0) errors.add(`${file}: missing or empty`);
  return refs.map(([, ref]) => check(file, ref, ""));
}

function check(source, ref, base) {
  const url = new URL(ref, `${SITE}/${base}`);
  if (url.origin !== SITE || OTHER_PAGES_SITE.test(url.pathname)) return;
  checked++;
  const path = decodeURIComponent(url.pathname).slice(1);
  const target = [path, `${path}.html`, join(path, "index.html")].find((file) => files.has(file));
  const id = decodeURIComponent(url.hash.slice(1));
  if (!target) errors.add(`${source}: broken reference ${ref}`);
  else if (id && !pages.get(target)?.some((tag) => tag.id === id)) errors.add(`${source}: no element with id for ${ref}`);
  return target;
}
