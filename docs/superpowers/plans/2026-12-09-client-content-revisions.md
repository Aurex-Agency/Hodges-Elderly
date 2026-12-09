# Client Content Revisions (December 2026) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Bring the live site in line with what Aaliyah asked for by text: elderly-and-disabled in-home care only, paid by Medicaid, across thirteen counties, with photos.

**Architecture:** Almost all content flows from `src/lib/site.ts`, so most changes are data edits there, followed by a sweep of the hard-coded copy in pages, guides, and structured data. A new audit script crawls the built site for retired terms and is the pass/fail gate for every task. Retired URLs get permanent redirects so nothing indexed since the August launch 404s.

**Tech Stack:** Next.js 16.3.2 (read `node_modules/next/dist/docs/` before touching `next.config.ts` or `next/image`, per `AGENTS.md`), React 19, Tailwind 4, Playwright for scripts.

**Spec:** Aaliyah's text messages, transcribed here in full because there is no other spec document:

1. "take off all the idd anything dealing with Heavenly Angels take it off and add pictures"
2. "Counties we serve: Alcorn, Benton, Calhoun, Chickasaw, Itawamba, Lafayette, Lee, Marshall, Monroe, Pontotoc, Prentiss, Tippah, Union"
3. "Medicaid not Medicare"
4. "Home in community take it out too. take out ride to the doctors the workers can not drive the client take that out as well"
5. "Supportive living supervise living take that out anything only focused on elderly and disabled"
6. "Take rate out too long term insurance take out anything that has Medicare on it"

## Global Constraints

- No rendered page, metadata, JSON-LD, alt text, or email may contain: IDD, "intellectual", "developmental", autism/autistic, "mental illness", "mental health", "behavior support", "supervised living", "supported living", "home and community", "Heavenly Angels", "Medicare", "long-term care insurance", "transportation", "rides", "hourly rate", "our rates", or any dollar figure for the cost of care.
- Nothing may say or imply a caregiver drives the client anywhere.
- County list is exactly the thirteen above, in that alphabetical order. No copy may say "seven".
- Business name stays "Hodges Elderly and Disable Services" (see the comment in `site.ts`).
- No stock or generated photos of people presented as her staff or clients. Only photos she supplies.
- Do not render any claim still listed in `site.withheldClaims`.
- Every retired URL returns a 308 to a live page, and is absent from the sitemap.

## Open questions for Aaliyah (defaults are what the plan builds if unanswered)

| # | Question | Default |
|---|---|---|
| Q1 | May the site say outright "We accept Medicaid through the Elderly and Disabled Waiver"? (Currently withheld.) | Yes, her "Medicaid not Medicare" is taken as confirmation |
| Q2 | Medicaid only, or does she still take private-pay families? | Keep one line: "Not on Medicaid? Call and we will talk it through." No prices |
| Q3 | Keep veterans and the VA Aid and Attendance guide? | Remove. She said elderly and disabled only, Medicaid only |
| Q4 | Can caregivers run errands without the client in the car (groceries, pharmacy pickup)? | Keep "grocery shopping" under meals and homemaking, drop everything else |
| Q5 | Her story currently says "eight years supporting adults with IDD and mental illness". Is "eight years as a caregiver" accurate without that? | Use "eight years as a caregiver before opening her own agency" |
| Q6 | Photos: headshot, caregivers at work (with consent), office exterior | Task 6 is blocked until files arrive |

## Review Focus

- A visitor or Google following an old link to a removed service or guide: expects to land on a relevant live page, not a 404. Pinned in Task 1 (redirect check).
- A family in one of the six new counties reading the waiver guide: expects the correct agency to call. Alcorn, Benton, Marshall, Prentiss, Tippah are NOT Three Rivers PDD. Pinned in Task 4.
- A share preview (Open Graph image or alt text) still showing old services or "seven counties". Pinned in Task 5.
- The lead-notification email and form still offering a retired service. Pinned in Task 2.
- JSON-LD in `layout.tsx` and `services/[slug]/page.tsx` still advertising retired services to search engines. Pinned in Task 5.

---

### Task 1: Content audit script and redirects

**Files:**
- Create: `scripts/content-audit.mjs`
- Modify: `next.config.ts`

**Interfaces:**
- Produces: `BASE=http://localhost:3000 node scripts/content-audit.mjs` exits 0 only when every check passes. All later tasks use it as their test.

- [ ] **Step 1: Write `scripts/content-audit.mjs`.** Follow the style of `scripts/sitemap-audit.mjs` (fetch sitemap, rewrite origin to `BASE`). For every sitemap URL fetch the HTML (including `<head>` and JSON-LD) and fail on any match of:

```js
const BANNED = [
  /\bIDD\b/i, /intellectual/i, /developmental/i, /autis/i, /mental (illness|health)/i,
  /behaviou?r(al)? support/i, /supervised living/i, /support(ed|ive) living/i,
  /home and community/i, /heavenly/i, /medicare/i, /long-term care insurance/i,
  /transportation/i, /\brides?\b/i, /hourly rate/i, /our rates/i, /\bseven\b/i,
  /\$\d/,
];
const COUNTIES = ["Alcorn","Benton","Calhoun","Chickasaw","Itawamba","Lafayette","Lee",
  "Marshall","Monroe","Pontotoc","Prentiss","Tippah","Union"];
const REDIRECTS = {
  "/services/idd-and-mental-health-support": "/services",
  "/services/errands-and-transportation": "/services",
  "/services/home-and-community-supports": "/services",
  "/services/supervised-living": "/services",
  "/services/behavioral-supervised-living": "/services",
  "/services/behavior-support": "/services",
  "/guides/home-health-vs-in-home-care": "/guides",
  "/guides/what-in-home-care-costs-in-mississippi": "/paying-for-care",
  "/guides/va-aid-and-attendance-for-in-home-care": "/paying-for-care", // drop if Q3 = keep
};
```

  Also assert: `/service-area`, `/` and `/contact` each contain all 13 county names; each `REDIRECTS` key returns 308 with the mapped `location` (fetch with `redirect: "manual"`); no `REDIRECTS` key appears in the sitemap. Print URL plus the matched text for each failure.

  The `$\d` rule will flag the Medicaid income and asset limits in the waiver guide. Those are eligibility figures, not prices, so allow `/guides/elderly-and-disabled-waiver-north-mississippi` an exemption for that one rule only.

- [ ] **Step 2: Run it and confirm it fails.** `npm run build && npm run start &` then `BASE=http://localhost:3000 node scripts/content-audit.mjs`. Expected: non-zero exit, dozens of hits.
- [ ] **Step 3: Add `redirects()` to `next.config.ts`** with the `REDIRECTS` map, `permanent: true`. Check the redirects doc under `node_modules/next/dist/docs/` first.
- [ ] **Step 4: Commit.** `git commit -m "chore: add content audit and redirects for retired pages"`

### Task 2: Services, audience, and FAQs in `site.ts`

**Files:**
- Modify: `src/lib/site.ts`, `src/components/ServiceIllustration.tsx`, `src/components/ServicesExplorer.tsx`, `src/app/services/page.tsx`, `src/app/services/[slug]/page.tsx`, `src/app/page.tsx:98-170`, `src/components/LeadForm.tsx`, `src/lib/email-template.ts`, `src/lib/mail.ts`

- [ ] **Step 1: `services`** keeps exactly four entries: `personal-care`, `companion-care`, `meals-and-homemaking`, `respite-for-family`. Delete the other six. In `companion-care`, no change. In `meals-and-homemaking` keep "Grocery shopping and putting it away" (Q4).
- [ ] **Step 2: Delete `SERVICE_GROUPS` and the `group` field.** Remove the group headings and the residential branch (`services/[slug]/page.tsx:153-159`) wherever they are consumed, and the homepage paragraphs at `page.tsx:104` and `page.tsx:163-165` about supervised living.
- [ ] **Step 3: `WHO_WE_SERVE`** becomes two entries: `elderly` ("Older adults", staying in the house they know) and `disabled` ("Adults with physical disabilities", help with the parts of the day a disability makes hard). Rewrite `page.tsx:131-132` to match.
- [ ] **Step 4: `faqs`.** Delete: "somewhere for someone to live", "autistic adults and people with intellectual disabilities", "turned away before", "work with veterans" (Q3), "What does in-home care cost?", "Does Medicare pay for this?". Change "bathing and errands" to "bathing and meals". Add under "What we do": Q "Can a caregiver drive my mother to appointments?" A "No. Our caregivers do not transport clients." written without the banned words. Replace the withheld Medicaid answer with: "Yes. We provide care through Mississippi Medicaid's Elderly and Disabled Waiver. Whether someone qualifies is decided by the Division of Medicaid, and we can walk you through how to apply." and remove its `withheld` flag (Q1).
- [ ] **Step 5: `withheldClaims`.** Remove the Medicaid and two DMH entries. Add "Medicare coverage of any kind", "published rates or prices", "caregivers transporting clients", "IDD, behavior support, or residential services".
- [ ] **Step 6: Delete `PRICING_CONFIRMED`** and its comment.
- [ ] **Step 7: Remove the six retired keys from `ServiceIllustration.tsx`,** and any retired service named in `LeadForm.tsx`, `email-template.ts`, `mail.ts`.
- [ ] **Step 8: Verify.** `npx tsc --noEmit && npm run lint && npm run build`. Expected: clean; build lists four `/services/*` pages.
- [ ] **Step 9: Commit.** `git commit -m "content: narrow services to elderly and disabled in-home care"`

### Task 3: Thirteen counties

**Files:**
- Modify: `src/lib/site.ts` (counties, towns), `src/app/page.tsx:16,57,297`, `src/app/service-area/page.tsx:7-20`, `src/app/careers/page.tsx:9,71`, `src/app/services/[slug]/page.tsx:158-179`, `src/app/in-home-care/[town]/page.tsx:203`, `src/components/chrome.tsx:203`, `src/app/guides/page.tsx:48`, `src/lib/guides.ts:72,84`, `src/app/layout.tsx:33,88`

**Interfaces:**
- Produces: `export const countyCountWord = "thirteen"` and `export const countyCount = site.counties.length` from `site.ts`.

- [ ] **Step 1: `site.counties`** in this order, cycling the existing accents (green, pink, spruce, clay, ochre, wine): Alcorn, Benton, Calhoun, Chickasaw, Itawamba, Lafayette, Lee, Marshall, Monroe, Pontotoc, Prentiss, Tippah, Union. `href` stays `/in-home-care/tupelo|pontotoc|new-albany` for Lee, Pontotoc, Union and `/service-area` for the rest.
- [ ] **Step 2: `site.towns`** add, all `page: false`: Corinth (Alcorn), Ashland (Benton), Calhoun City (Calhoun), Holly Springs (Marshall), Booneville (Prentiss), Ripley (Tippah).
- [ ] **Step 3: Replace every literal "seven"/"Seven"/`value: 7`** in the files above with `countyCountWord` / `countyCount`. The `service-area` meta description lists counties by hand: build it from `countyNames`. "All within reach of Tupelo" stays (Corinth and Holly Springs are about an hour).
- [ ] **Step 4: Check the county grid** on `/` and `/service-area` at 390px and 1440px with `scripts/shoot.mjs`. Thirteen tiles must not leave a lone orphan that looks broken; adjust the grid columns if it does.
- [ ] **Step 5: Verify.** `grep -rniE "\bseven\b" src` returns only the two unrelated code comments (`FigureScene.tsx`, `ScrollTint.tsx`); rewrite the `FigureScene` one.
- [ ] **Step 6: Commit.** `git commit -m "content: expand service area to thirteen counties"`

### Task 4: Medicaid, not Medicare; no rates; guides

**Files:**
- Modify: `src/app/paying-for-care/page.tsx`, `src/lib/site.ts` (NAV), `src/lib/guides.ts`, `src/app/guides/page.tsx:11,48`, `src/app/answers/page.tsx:9,98`, `src/app/page.tsx:349`, `src/app/guides/elderly-and-disabled-waiver-north-mississippi/page.tsx`, `src/app/guides/signs-a-parent-needs-help-at-home/page.tsx`
- Delete: `src/app/guides/home-health-vs-in-home-care/`, `src/app/guides/what-in-home-care-costs-in-mississippi/`, `src/app/guides/va-aid-and-attendance-for-in-home-care/` (last one only if Q3 = remove)

- [ ] **Step 1: Rebuild `/paying-for-care` around Medicaid.** Title "Paying for Care with Medicaid in North Mississippi"; hero "Care at home, paid for by Medicaid."; body: what the E&D Waiver covers, who decides eligibility, link to the waiver guide, call button. Delete the "Our rates" block, the Private pay, Long-term care insurance and VA cards, and the "What Medicare does not cover" section (`:121-135`). One closing line for Q2.
- [ ] **Step 2: NAV** label "What It Costs" becomes "Medicaid".
- [ ] **Step 3: Delete the guide directories** and their entries in `guides.ts`; fix any `related` links pointing at them.
- [ ] **Step 4: Waiver guide.** Remove the ID/DD waiver passages (`:118`, `:281-285`), "Medicare" at `:208`, and the private-pay line at `:266`. Rewrite "Who runs it in our counties" (`:165-182`): Three Rivers PDD covers Calhoun, Chickasaw, Itawamba, Lafayette, Lee, Monroe, Pontotoc, Union; Northeast Mississippi PDD covers Alcorn, Benton, Marshall, Prentiss, Tippah. Take both offices' phone numbers from their own websites, add them to the guide's sources list, and update the "checked on" date.
- [ ] **Step 5: Signs guide.** Read it end to end; a parent no longer driving stays as a warning sign, but remove any sentence suggesting we provide the driving.
- [ ] **Step 6: Metadata copy** at `answers/page.tsx:9,98`, `guides/page.tsx:11,48`, `page.tsx:349`: "Medicaid" only.
- [ ] **Step 7: Verify.** `npm run build`, then `grep -rniE "medicare|long-term care ins|private pay" src` returns nothing.
- [ ] **Step 8: Commit.** `git commit -m "content: Medicaid-only payment copy, remove rates and retired guides"`

### Task 5: Her story, remaining copy, structured data, share images

**Files:**
- Modify: `src/app/about/page.tsx:9,38-46`, `src/app/page.tsx:15,270-280`, `src/components/chrome.tsx:160-165`, `src/app/careers/page.tsx:54,65-66`, `src/app/layout.tsx:33,85-125`, `src/app/services/page.tsx:10`, `src/app/in-home-care/[town]/page.tsx:18-30`, `src/app/opengraph-image.alt.txt`, `src/app/twitter-image.alt.txt`, `docs/AUREX-STATUS.md`
- Possibly regenerate: `src/app/opengraph-image.jpg`, `src/app/twitter-image.jpg` via `scripts/social-assets.mjs`

- [ ] **Step 1: Founder story** (about page, homepage, footer): keep the grandmother story; replace the IDD and mental illness sentences with "eight years as a caregiver before opening her own agency" (Q5). Homepage stat label becomes "years caring for people at home". No mention of any other agency.
- [ ] **Step 2: Careers.** "rides to the doctor" out of the job description; "intellectual and developmental disabilities" out of the experience line; add "Caregivers do not drive clients."
- [ ] **Step 3: Town pages.** Reword `:18` and `:24-30` so appointments and driving are not presented as something we handle.
- [ ] **Step 4: `layout.tsx`.** Description: "Founder-led in-home care for elderly and disabled adults across thirteen counties in North Mississippi. Call 662-788-2032." JSON-LD description, `knowsAbout`, and offer list reduced to the four services; `areaServed` already derives from `site.counties`.
- [ ] **Step 5: Share images.** Open the two root images and both `.alt.txt` files. If either shows retired services or a county count, update the template in `scripts/social-assets.mjs` and regenerate.
- [ ] **Step 6: Run the full gate.** Build, start, `BASE=http://localhost:3000 node scripts/content-audit.mjs` and `BASE=http://localhost:3000 node scripts/sitemap-audit.mjs`. Expected: both exit 0. Then `node scripts/a11y.mjs` and `node scripts/overflow.mjs`.
- [ ] **Step 7: Update `docs/AUREX-STATUS.md`** with the date, what changed, and the open questions still unanswered.
- [ ] **Step 8: Commit.** `git commit -m "content: founder story, structured data and share copy match new scope"`

### Task 6: Photos (blocked on Q6)

**Files:**
- Create: `public/photos/*.jpg`
- Modify: `src/app/about/page.tsx`, `src/app/page.tsx` (founder section and hero), `src/app/services/[slug]/page.tsx`, `next.config.ts` if image config is needed

- [ ] **Step 1: Request from Aaliyah:** her headshot (the one on her contact card is suitable), two or three photos of caregivers at work with written consent from anyone pictured, and the office exterior. Minimum 2000px on the long edge.
- [ ] **Step 2: Place them** with `next/image` (read the image doc in `node_modules/next/dist/docs/` first): headshot on `/about` and the homepage founder section; one care photo in the homepage hero area beside the existing illustration; one on each service page where the subject matches. Real `alt` text describing what is in the photo. Illustrations stay wherever no real photo fits.
- [ ] **Step 3: Verify** at 390px and 1440px with `scripts/shoot.mjs`, check no layout shift with `scripts/content-jump.mjs`, re-run `scripts/a11y.mjs`.
- [ ] **Step 4: Commit.** `git commit -m "feat: add client photography"`

### Task 7: Ship

- [ ] **Step 1:** Push the branch, open the Vercel preview, and run both audit scripts against the preview URL.
- [ ] **Step 2:** Send Aaliyah the preview link with the six open questions before merging to production.
- [ ] **Step 3:** After production deploy, run `node scripts/sitemap-audit.mjs` against the live domain and resubmit the sitemap in Search Console.
