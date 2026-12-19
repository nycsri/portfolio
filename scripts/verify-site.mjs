#!/usr/bin/env node
// Release gate: privacy (no phone, no email), dead links, leftover template content.
// Usage: node --use-system-ca scripts/verify-site.mjs [baseUrl]   (default http://localhost:3000)
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { basename, extname, join } from "node:path";

const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const PHONE = /(?<![\d-])\(?\d{3}\)?[-.\s]\d{3}[-.\s]\d{4}(?![\d-])/;
// A share link ("mailto:?subject=…") has no recipient and is allowed; an address is not.
const MAILTO_WITH_RECIPIENT = /mailto:[^?"'\s<>]/i;
const EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9-]+(?:\.[A-Z0-9-]+)*\.[A-Z]{2,}/i;
// public/ ships to every visitor: only these files may be in it.
const PUBLIC_ALLOW = new Set([
  "public/images/avatar.png",
  "public/resume/Srikanth_Subramanian_Resume.pdf",
]);
const LABS_CROSS_LINKS = ["/labs/framelody", "/labs/repo-aegis"];
const ARCCOGNI_WORK = [
  "/work/realtime-ai-translator",
  "/work/ltx-music-video-builder",
  "/work/command-ai",
];
const TEMPLATE_MARKERS = [
  "selene",
  "example@gmail.com",
  "noreply@example.com",
  "magic-portfolio-demo",
  "creativ3",
  "jakarta",
  "once_ui",
  "linkedin.com/company/once-ui",
  "lorant",
  "/images/gallery/",
  "/images/projects/",
];
const EXPECTED_COUNTS = { work: 6, labs: 4 };
const ATTRIBUTION = "once-ui.com/products/magic-portfolio";
const LICENCE = "creativecommons.org/licenses/by-nc/4.0";
const TEXT_EXT = new Set([
  ".ts",
  ".tsx",
  ".mdx",
  ".md",
  ".json",
  ".txt",
  ".xml",
  ".svg",
  ".css",
  ".scss",
  ".mjs",
]);

const failures = [];
const fail = (msg) => failures.push(msg);

function slugs(dir) {
  return existsSync(dir)
    ? readdirSync(dir)
        .filter((f) => f.endsWith(".mdx"))
        .map((f) => basename(f, ".mdx"))
    : [];
}

function walk(dir, out = [], exts = TEXT_EXT) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    const full = join(dir, name).replace(/\\/g, "/");
    if (statSync(full).isDirectory()) walk(full, out, exts);
    else if (!exts || exts.has(extname(name))) out.push(full);
  }
  return out;
}

function scanText(label, text) {
  const phone = text.match(PHONE);
  if (phone) fail(`phone-like number in ${label}: "${phone[0].replace(/\d(?=\d{2})/g, "•")}"`);
  if (MAILTO_WITH_RECIPIENT.test(text)) fail(`mailto link with an address in ${label}`);
  if (EMAIL.test(text)) fail(`email address in ${label}`);
  const lower = text.toLowerCase();
  for (const marker of TEMPLATE_MARKERS)
    if (lower.includes(marker)) fail(`template leftover "${marker}" in ${label}`);
}

async function get(url) {
  try {
    const res = await fetch(url, { redirect: "manual" });
    const type = res.headers.get("content-type") ?? "";
    const isText = /text|xml|json|javascript/.test(type);
    return { status: res.status, type, text: isText ? await res.text() : "" };
  } catch (error) {
    return { status: 0, text: "", error: String(error) };
  }
}

const work = slugs("src/app/work/projects");
const labs = slugs("src/app/labs/posts");
if (work.length !== EXPECTED_COUNTS.work)
  fail(`expected ${EXPECTED_COUNTS.work} work case studies, found ${work.length}`);
if (labs.length !== EXPECTED_COUNTS.labs)
  fail(`expected ${EXPECTED_COUNTS.labs} labs posts, found ${labs.length}`);

const MUST_200 = [
  "/",
  "/about",
  "/work",
  "/labs",
  "/sitemap.xml",
  "/robots.txt",
  "/llms.txt",
  "/llms-full.txt",
  "/api/rss",
  "/resume/Srikanth_Subramanian_Resume.pdf",
  ...work.map((s) => `/work/${s}`),
  ...labs.map((s) => `/labs/${s}`),
];
const MUST_404 = [
  "/blog",
  "/blog/quick-start",
  "/gallery",
  "/api/likes/x",
  "/api/views/x",
  "/api/authenticate",
  "/api/check-auth",
  "/locked",
];

for (const file of walk("public", [], null))
  if (!PUBLIC_ALLOW.has(file)) fail(`unexpected file shipped from public/: ${file}`);

// Built pages, as Next will serve them (spec §8: scan .next output too).
for (const file of walk(
  ".next/server/app",
  [],
  new Set([".html", ".rsc", ".body", ".txt", ".xml"]),
))
  scanText(file, readFileSync(file, "utf8"));

const og = await get(`${base}/api/og/generate?title=test`);
if (og.status !== 200 || !og.type.startsWith("image/png"))
  fail(`OG image route returned ${og.status} ${og.type || og.error || ""}`);

for (const file of [
  ...walk("src/resources"),
  ...walk("src/app/work/projects"),
  ...walk("src/app/labs/posts"),
  ...walk("public"),
]) {
  scanText(file, readFileSync(file, "utf8"));
}

const internal = new Set();
const external = new Set();
for (const path of MUST_200) {
  const { status, text, error } = await get(base + path);
  if (status !== 200) {
    fail(`${path} returned ${status}${error ? ` (${error})` : ""}`);
    continue;
  }
  scanText(path, text);
  for (const [, url] of text.matchAll(/(?:href|src)="([^"#]+)"/g)) {
    const clean = url.replace(/&amp;/g, "&");
    if (clean.startsWith("/") && !clean.startsWith("//") && !clean.startsWith("/_next/"))
      internal.add(clean);
    else if (clean.startsWith("https://")) external.add(clean);
  }
  if (path === "/" && !text.includes(ATTRIBUTION))
    fail("Once UI attribution link missing from footer");
  if (path === "/" && !text.includes(LICENCE)) fail("CC BY-NC licence link missing from footer");
  if (path === "/") {
    const resume = text.indexOf('href="/resume/');
    const firstListedWork = text.indexOf('href="/work/driver-dashboard"');
    if (resume < 0 || firstListedWork < 0 || resume > firstListedWork)
      fail("home: résumé/LinkedIn/GitHub actions are not above the featured work list");
  }
  if (path === "/about")
    for (const link of LABS_CROSS_LINKS)
      if (!text.includes(`href="${link}"`)) fail(`/about does not link to ${link}`);
  if (path === "/about") {
    const start = text.indexOf(">Arccogni<");
    const end = text.indexOf(">Goldman Sachs<");
    const role = start >= 0 && end > start ? text.slice(start, end) : "";
    for (const link of ARCCOGNI_WORK)
      if (!role.includes(`href="${link}"`)) fail(`/about: Arccogni role does not link to ${link}`);
  }
}

for (const path of MUST_404) {
  const { status } = await get(base + path);
  if (status !== 404) fail(`${path} should be 404, returned ${status}`);
}

for (const path of internal) {
  const { status } = await get(base + path);
  if (status >= 400 || status === 0) fail(`internal link ${path} returned ${status}`);
}

const repos = new Set();
for (const url of external) {
  const m = url.match(/^https:\/\/github\.com\/([\w.-]+)\/([\w.-]+)\/?$/);
  if (m) repos.add(`${m[1]}/${m[2]}`);
}
for (const repo of repos) {
  const res = await fetch(`https://api.github.com/repos/${repo}/contents`, {
    headers: { "User-Agent": "portfolio-verify" },
  }).catch(() => null);
  if (!res || res.status !== 200) {
    fail(`GitHub repo ${repo} not reachable (${res?.status ?? "network"})`);
    continue;
  }
  const entries = await res.json();
  if (!Array.isArray(entries) || entries.length <= 1)
    fail(`GitHub repo ${repo} is linked but holds no code`);
}

console.log(
  `checked ${MUST_200.length} pages, ${internal.size} internal links, ${repos.size} GitHub repos`,
);
const others = [...external].filter((u) => !u.startsWith("https://github.com/"));
console.log(`external links for manual review:\n  ${others.join("\n  ") || "(none)"}`);
if (failures.length) {
  for (const f of failures) console.log(`FAIL ${f}`);
  process.exit(1);
}
console.log("PASS");
