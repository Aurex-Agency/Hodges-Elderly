/* Index for the guides section.
 *
 * Named "guides" rather than "blog" on purpose. The reader is usually an
 * adult child at eleven at night trying to work out what to do about a
 * parent. "Guides" tells them the page will answer something; "blog"
 * tells them it will be about us.
 *
 * Every guide here answers a question people in these thirteen counties
 * genuinely type into Google, and every factual claim in one is sourced
 * to a primary source (Medicaid, the VA, MSDH, the planning and development districts) rather than
 * to another agency's marketing page.
 *
 * Dates are literal strings, not new Date(), so a rebuild never quietly
 * republishes everything with today's date.
 *
 * This module deliberately has NO value imports. scripts/social-assets.mjs
 * loads it directly under plain node to generate a share card per guide,
 * and node resolves extensionless specifiers differently from the bundler,
 * so a single `import { site } from "./site"` here breaks that script. The
 * metadata builder that does need `site` lives in guide-meta.ts.
 */

export type Guide = {
  slug: string;
  /** The H1. Written for a person, not for a keyword. */
  title: string;
  /** The <title>. Written for the search result, and kept under ~60 chars
   *  before the site-name suffix so it does not get truncated. */
  metaTitle: string;
  description: string;
  /** Standfirst under the H1. */
  dek: string;
  category: string;
  published: string;
  updated: string;
  readMinutes: number;
  /** The primary question this guide exists to answer, verbatim, as a
   *  person would ask it. Used for the FAQ-style summary block. */
  question: string;
  /** Accent token, so each guide carries a colour like services do. */
  accent: "pink" | "green" | "spruce" | "clay" | "ochre" | "wine";
  /** Internal links that belong at the foot of this guide. */
  related: { label: string; href: string }[];
};

export const guides: Guide[] = [
  {
    slug: "elderly-and-disabled-waiver-north-mississippi",
    title:
      "How to apply for the Elderly and Disabled Waiver in North Mississippi",
    metaTitle: "Applying for the E&D Waiver in North Mississippi",
    description:
      "Mississippi's waiver pays for in-home care instead of a nursing home. Who qualifies, who runs it in our thirteen counties, and how to start.",
    dek: "If your parent would otherwise need a nursing home, Mississippi Medicaid may pay for care at home instead. Almost nobody explains how to actually start that process locally, so here it is.",
    category: "Paying for care",
    published: "2026-08-25",
    updated: "2026-12-09",
    readMinutes: 8,
    question:
      "How do I apply for the Mississippi Elderly and Disabled Waiver near Tupelo?",
    accent: "green",
    related: [
      { label: "Paying for care with Medicaid", href: "/paying-for-care" },
      { label: "Personal care at home", href: "/services/personal-care" },
      { label: "The thirteen counties we serve", href: "/service-area" },
    ],
  },
  {
    slug: "signs-a-parent-needs-help-at-home",
    title: "The signs a parent needs help at home, and the ones people miss",
    metaTitle: "Signs an Aging Parent Needs Help at Home",
    description:
      "What to look for in the house, the kitchen, the mail, and in how they move, plus how to raise it without starting a fight.",
    dek: "Nobody announces that they have started struggling. It shows up in the mail pile, the pantry, and the way they get out of a chair.",
    category: "Knowing when",
    published: "2026-08-25",
    updated: "2026-08-25",
    readMinutes: 8,
    question: "How do I know when my elderly parent needs in-home care?",
    accent: "clay",
    related: [
      { label: "How care starts with us", href: "/contact" },
      { label: "Companion care", href: "/services/companion-care" },
      { label: "Respite for family", href: "/services/respite-for-family" },
    ],
  },
  {
    slug: "va-aid-and-attendance-for-in-home-care",
    title: "VA Aid and Attendance, and how families use it to pay for care",
    metaTitle: "VA Aid & Attendance for In-Home Care in Mississippi",
    description:
      "A monthly VA supplement wartime veterans and surviving spouses can put toward in-home care. Who qualifies, what it pays, and free help filing.",
    dek: "It is one of the most underclaimed benefits in the country, and in a state with as many veterans as Mississippi that is a lot of families going without something already owed to them.",
    category: "Paying for care",
    published: "2026-08-25",
    updated: "2026-12-09",
    readMinutes: 7,
    question:
      "Can VA benefits pay for in-home care for a veteran or surviving spouse?",
    accent: "wine",
    related: [
      { label: "Paying for care with Medicaid", href: "/paying-for-care" },
      { label: "Personal care at home", href: "/services/personal-care" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    slug: "caregiver-burnout-and-when-to-get-respite",
    title: "Caregiver burnout, and when it is time to get respite",
    metaTitle: "Caregiver Burnout and When to Get Respite Care",
    description:
      "The early signs of caregiver burnout, why it matters for the person you care for, and how a few regular hours of in-home respite can help.",
    dek: "If you have become the one doing all of it, your own health is part of the care plan. Here is how to tell when you are running out of room, and what a few regular hours of help can change.",
    category: "Caring at home",
    published: "2026-12-09",
    updated: "2026-12-09",
    readMinutes: 7,
    question:
      "How do I know if I have caregiver burnout, and how do I get respite care?",
    accent: "wine",
    related: [
      { label: "In-home respite for family", href: "/services/respite-for-family" },
      {
        label: "Applying for the Elderly and Disabled Waiver",
        href: "/guides/elderly-and-disabled-waiver-north-mississippi",
      },
      {
        label: "Signs a parent needs help at home",
        href: "/guides/signs-a-parent-needs-help-at-home",
      },
    ],
  },
  {
    slug: "making-a-home-safer-after-a-fall",
    title: "Making a home safer after a fall, room by room",
    metaTitle: "Making a Home Safer After a Fall: Room by Room",
    description:
      "A room-by-room checklist for an older person's home after a fall: floors, lighting, bathroom, stairs, footwear, nights, and when to tell the doctor.",
    dek: "A fall, or a near miss, is a warning as much as an accident. Most of what makes a house safer is small, and a good part of it can be done tonight.",
    category: "Caring at home",
    published: "2026-12-09",
    updated: "2026-12-09",
    readMinutes: 7,
    question: "How do I make my elderly parent's home safer after a fall?",
    accent: "spruce",
    related: [
      { label: "Personal care at home", href: "/services/personal-care" },
      { label: "Meals and homemaking", href: "/services/meals-and-homemaking" },
      {
        label: "Signs a parent needs help at home",
        href: "/guides/signs-a-parent-needs-help-at-home",
      },
    ],
  },
  {
    slug: "coming-home-from-the-hospital",
    title: "When a parent comes home from the hospital: the first week",
    metaTitle: "When a Parent Comes Home From the Hospital",
    description:
      "What to sort out before discharge and in the first week home: questions to ask, the house, food, nights, medication lists, and warning signs.",
    dek: "Being told she is going home tomorrow is good news, and it is also the start of the hardest week. Here is what to ask before discharge and what to have ready at the house.",
    category: "Caring at home",
    published: "2026-12-09",
    updated: "2026-12-09",
    readMinutes: 8,
    question:
      "What do I need to do when my elderly parent comes home from the hospital?",
    accent: "ochre",
    related: [
      { label: "Personal care at home", href: "/services/personal-care" },
      { label: "In-home respite for family", href: "/services/respite-for-family" },
      { label: "Paying for care with Medicaid", href: "/paying-for-care" },
    ],
  },
  {
    slug: "what-to-have-ready-for-the-medicaid-waiver-assessment",
    title: "What to have ready for the Medicaid waiver assessment",
    metaTitle: "What to Have Ready for the Waiver Assessment",
    description:
      "What to gather before Mississippi's Elderly and Disabled Waiver assessment, who should be in the room, and how to describe an ordinary day.",
    dek: "The assessment is an hour at the kitchen table, and families often undersell what is really going on. Here is what to gather, who should be there, and how to describe an ordinary day.",
    category: "Paying for care",
    published: "2026-12-09",
    updated: "2026-12-09",
    readMinutes: 7,
    question:
      "What do I need for the Mississippi Elderly and Disabled Waiver assessment?",
    accent: "spruce",
    related: [
      {
        label: "How to apply for the Elderly and Disabled Waiver",
        href: "/guides/elderly-and-disabled-waiver-north-mississippi",
      },
      { label: "Paying for care with Medicaid", href: "/paying-for-care" },
      { label: "Personal care at home", href: "/services/personal-care" },
    ],
  },
  {
    slug: "in-home-care-or-a-nursing-home",
    title: "In-home care or a nursing home: how to think it through",
    metaTitle: "In-Home Care or a Nursing Home: How to Decide",
    description:
      "What care at home and a nursing home each provide, the signs home is still workable, the signs it is not, and how Mississippi Medicaid can help.",
    dek: "It is rarely one big decision. It is a question you keep asking: can what your parent needs today be met in their own house, with the help that is actually available?",
    category: "Knowing when",
    published: "2026-12-09",
    updated: "2026-12-09",
    readMinutes: 6,
    question: "Should my parent have care at home or move to a nursing home?",
    accent: "wine",
    related: [
      {
        label: "How to apply for the Elderly and Disabled Waiver",
        href: "/guides/elderly-and-disabled-waiver-north-mississippi",
      },
      {
        label: "Signs a parent needs help at home",
        href: "/guides/signs-a-parent-needs-help-at-home",
      },
      { label: "Respite for family", href: "/services/respite-for-family" },
    ],
  },
  {
    slug: "home-health-vs-in-home-care",
    title: "Home health and in-home care are not the same thing",
    metaTitle: "Home Health vs In-Home Care: The Difference",
    description:
      "Home health is medical care ordered by a doctor. In-home care is everyday help with bathing, meals, and the house. How to tell which you need.",
    dek: "One is nurses and therapists, sent on a doctor's order. The other is everyday help with bathing, meals, and the house. Many families need both, and calling the wrong one wastes time.",
    category: "Getting started",
    published: "2026-12-09",
    updated: "2026-12-09",
    readMinutes: 6,
    question: "What is the difference between home health and in-home care?",
    accent: "ochre",
    related: [
      { label: "Personal care at home", href: "/services/personal-care" },
      { label: "Common questions, answered", href: "/answers" },
      { label: "How care starts with us", href: "/contact" },
    ],
  },
  {
    slug: "how-to-choose-an-in-home-care-agency",
    title: "What to ask an in-home care agency before you agree to anything",
    metaTitle: "How to Choose an In-Home Care Agency: What to Ask",
    description:
      "The questions to ask any in-home care agency in North Mississippi before you say yes, and what good and bad answers sound like.",
    dek: "You find out how an agency really works on the morning nobody shows up. These questions get you most of that answer before you agree to anything.",
    category: "Getting started",
    published: "2026-12-09",
    updated: "2026-12-09",
    readMinutes: 7,
    question: "How do I choose an in-home care agency for my parent?",
    accent: "spruce",
    related: [
      { label: "Common questions, answered", href: "/answers" },
      {
        label: "Applying for the Elderly and Disabled Waiver",
        href: "/guides/elderly-and-disabled-waiver-north-mississippi",
      },
      { label: "How care starts with us", href: "/contact" },
    ],
  },
  {
    slug: "how-to-talk-to-a-parent-about-accepting-help",
    title:
      "How to talk to a parent about accepting help when they say they are fine",
    metaTitle: "How to Talk to a Parent About Accepting Help",
    description:
      "Timing, wording that works and wording that backfires, starting small, and what to do when a parent says no to help at home.",
    dek: "The first answer is almost always that they are fine. Here is how to raise it in a way that leaves the door open, and how to tell when you cannot wait.",
    category: "Knowing when",
    published: "2026-12-09",
    updated: "2026-12-09",
    readMinutes: 6,
    question: "How do I convince my elderly parent to accept help at home?",
    accent: "ochre",
    related: [
      {
        label: "Signs a parent needs help at home",
        href: "/guides/signs-a-parent-needs-help-at-home",
      },
      { label: "Meals and homemaking", href: "/services/meals-and-homemaking" },
      {
        label: "What to ask an in-home care agency",
        href: "/guides/how-to-choose-an-in-home-care-agency",
      },
    ],
  },
  {
    slug: "caring-for-an-adult-with-a-physical-disability-at-home",
    title: "Caring for an adult with a physical disability at home",
    metaTitle: "Caring for an Adult With a Physical Disability",
    description:
      "What daily help at home looks like, setting up the house, keeping them in charge, and how Mississippi's waiver covers adults from 21.",
    dek: "Most advice about care at home assumes the person is eighty. This is for the families of adults who are not, including how Medicaid can pay for help at any age from 21.",
    category: "Caring at home",
    published: "2026-12-09",
    updated: "2026-12-09",
    readMinutes: 7,
    question:
      "Can a disabled adult under 65 get in-home care through Medicaid in Mississippi?",
    accent: "wine",
    related: [
      { label: "Personal care at home", href: "/services/personal-care" },
      { label: "Respite for family", href: "/services/respite-for-family" },
      { label: "Paying for care with Medicaid", href: "/paying-for-care" },
    ],
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);

/* "25 August 2026" rather than "8/25/2026". Unambiguous, and easier to
 * read at a glance for someone who is skimming. */
export function formatGuideDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
