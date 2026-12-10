/* Checks the rendered site against what the client asked for on
 * 2026-12-09: in-home care for elderly and disabled adults only, paid for
 * by Medicaid, across thirteen counties, with no rates published and no
 * suggestion that a caregiver drives a client anywhere.
 *
 * It reads the pages the way a visitor and a crawler get them, head and
 * JSON-LD included, because that is where a retired service is most
 * likely to linger unnoticed.
 *
 *   BASE=http://localhost:3000 node scripts/content-audit.mjs
 */
const BASE = process.env.BASE ?? "https://hodgeselderlyanddisable.com";
const CANONICAL_ORIGIN = "https://hodgeselderlyanddisable.com";
const rewrite = (u) => (BASE === CANONICAL_ORIGIN ? u : u.replace(CANONICAL_ORIGIN, BASE));

const BANNED = [
  /\bIDD\b/i,
  /\bID\/DD\b/i,
  /intellectual/i,
  /developmental/i,
  /autis/i,
  /mental (illness|health)/i,
  /behaviou?r(al)? support/i,
  /supervised living/i,
  /support(ed|ive) living/i,
  /home and community/i,
  /heavenly/i,
  /medicare/i,
  /long-term care insurance/i,
  /transportation/i,
  /\brides?\b/i,
  /private[- ]pay/i,
  /hourly rate/i,
  /our rates/i,
  /\bseven\b/i,
];
/* A dollar figure anywhere is treated as a price, except in the waiver
 * guide and the VA guide, where the figures are the programs' own limits
 * and benefit amounts. */
const PRICE = /\$\s?\d[\d,]{1,}/;
const PRICE_EXEMPT = [
  "/guides/elderly-and-disabled-waiver-north-mississippi",
  // VA pension amounts, not prices.
  "/guides/va-aid-and-attendance-for-in-home-care",
];

const COUNTIES = [
  "Alcorn", "Benton", "Calhoun", "Chickasaw", "Itawamba", "Lafayette", "Lee",
  "Marshall", "Monroe", "Pontotoc", "Prentiss", "Tippah", "Union",
];
const MUST_LIST_COUNTIES = ["/", "/service-area", "/contact"];

const RETIRED = {
  "/services/idd-and-mental-health-support": "/services",
  "/services/errands-and-transportation": "/services/meals-and-homemaking",
  "/services/home-and-community-supports": "/services",
  "/services/supervised-living": "/services",
  "/services/behavioral-supervised-living": "/services",
  "/services/behavior-support": "/services",
  "/guides/what-in-home-care-costs-in-mississippi": "/paying-for-care",
};

/* The raw HTML is searched as it is, tags and all, so that meta content,
 * alt text and JSON-LD are covered. Only the noise is removed. */
const textOf = (html) =>
  html
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    // Framework reference tokens such as "$1" and "$undefined" in the
    // streamed payload are not prices.
    .replace(/\$(undefined|L?[0-9a-f]+\b|@)/g, " ")
    // Ampersand last, so "&amp;rsquo;" is not decoded twice.
    .replace(/&#x27;|&rsquo;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");

const xml = await (await fetch(`${BASE}/sitemap.xml`)).text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => rewrite(m[1]));
const paths = urls.map((u) => new URL(u).pathname.replace(/\/$/, "") || "/");

let failures = 0;
const fail = (where, what) => {
  failures++;
  console.log(`FAIL  ${where}\n      ${what}`);
};

console.log(`auditing ${urls.length} pages at ${BASE}\n`);

for (let i = 0; i < urls.length; i++) {
  const path = paths[i];
  const res = await fetch(urls[i]);
  if (res.status !== 200) {
    fail(path, `status ${res.status}`);
    continue;
  }
  const text = textOf(await res.text());

  for (const re of BANNED) {
    // The Medicaid answer on the Answers page says, in one line, that
    // Medicare is a different program. Asked for by the client.
    if (path === "/answers" && String(re) === "/medicare/i") continue;
    const m = text.match(re);
    if (m) {
      const at = Math.max(0, m.index - 50);
      fail(path, `${re}  …${text.slice(at, m.index + m[0].length + 50)}…`);
    }
  }
  if (!PRICE_EXEMPT.includes(path)) {
    const m = text.match(PRICE);
    if (m) fail(path, `price  …${text.slice(Math.max(0, m.index - 50), m.index + 40)}…`);
  }
  if (MUST_LIST_COUNTIES.includes(path)) {
    const missing = COUNTIES.filter((c) => !text.includes(c));
    if (missing.length) fail(path, `missing counties: ${missing.join(", ")}`);
  }
}

for (const [from, to] of Object.entries(RETIRED)) {
  if (paths.includes(from)) fail(from, "retired page is still in the sitemap");
  const res = await fetch(`${BASE}${from}`, { redirect: "manual" });
  const loc = res.headers.get("location") ?? "";
  const dest = loc.startsWith("http") ? new URL(loc).pathname : loc;
  if (res.status !== 308 || dest !== to) {
    fail(from, `expected 308 to ${to}, got ${res.status} ${loc}`);
  }
}

console.log(failures ? `\n${failures} failure(s)` : "all checks passed");
process.exit(failures ? 1 : 0);
