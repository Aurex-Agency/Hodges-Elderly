/* Single source of truth for business facts and page content.
 *
 * Everything here is either confirmed by the client or drawn from her
 * NPPES record (NPI 1376496257). Anything unconfirmed is marked TODO and
 * must not be rendered as a claim until she clears it.
 */

/* One switch for everything that must not happen before the real domain
 * is live: search indexing, the robots file, and the sitemap. Flipping
 * this to true is the launch step, and it is deliberately a single edit
 * rather than three scattered ones that can be half-done.
 *
 * Live since 2026-08-25 on hodgeselderlyanddisable.com. */
export const LAUNCH_READY = true;

export const site = {
  /* "Disable", not "Disabled", and "Services", not "Service".
   *
   * This is what the client says the business is called and it matches her
   * own logo artwork, which reads "HODGES ELDERLY & DISABLE SERVICES". An
   * earlier version of this file assumed the logo contained a typo and
   * published "Disabled Services". That was wrong, and it is a reminder
   * that a client's own name is a fact to be confirmed with them, not
   * corrected on their behalf.
   *
   * TODO(client): her NPI record (1376496257) is registered under a THIRD
   * spelling, "HODGES ELDERLY AND DISABLED SERVICE", differing on both
   * words. The website follows what she has told us. Worth her checking
   * whether the NPI registration should be amended to match, because that
   * is the name Medicaid and any insurer will be matching against, and a
   * mismatch causes real administrative friction at enrollment. */
  name: "Hodges Elderly and Disable Services",
  shortName: "Hodges Elderly & Disable Services",
  founder: "Aaliyah Hodges",
  firstName: "Aaliyah",
  founderTitle: "Founder & Administrator",

  phone: "662-788-2032",
  phoneHref: "tel:+16627882032",

  email: "admin@hodgeselderlyanddisable.com",

  // From NPPES. TODO(client): confirm this address should be published.
  address: {
    street: "3166 W Jackson St, Suite 3",
    city: "Tupelo",
    state: "MS",
    zip: "38801",
  },

  /* The real domain, live and pointing at Vercel. Everything canonical,
   * every sitemap URL, and the metadataBase all derive from this, so it
   * has to be exact and it has to have no trailing slash. */
  url: "https://hodgeselderlyanddisable.com",

  /* The thirteen counties the client listed by text on 2026-12-09, in the
   * order she gave them. */
  counties: [
    { name: "Alcorn", accent: "green", href: "/service-area" },
    { name: "Benton", accent: "pink", href: "/service-area" },
    { name: "Calhoun", accent: "spruce", href: "/service-area" },
    { name: "Chickasaw", accent: "clay", href: "/service-area" },
    { name: "Itawamba", accent: "ochre", href: "/service-area" },
    { name: "Lafayette", accent: "wine", href: "/service-area" },
    { name: "Lee", accent: "green", href: "/in-home-care/tupelo" },
    { name: "Marshall", accent: "pink", href: "/service-area" },
    { name: "Monroe", accent: "spruce", href: "/service-area" },
    { name: "Pontotoc", accent: "clay", href: "/in-home-care/pontotoc" },
    { name: "Prentiss", accent: "ochre", href: "/service-area" },
    { name: "Tippah", accent: "wine", href: "/service-area" },
    { name: "Union", accent: "green", href: "/in-home-care/new-albany" },
  ],

  towns: [
    { name: "Tupelo", slug: "tupelo", county: "Lee", page: true },
    { name: "New Albany", slug: "new-albany", county: "Union", page: true },
    { name: "Pontotoc", slug: "pontotoc", county: "Pontotoc", page: true },
    { name: "Oxford", slug: "oxford", county: "Lafayette", page: false },
    { name: "Corinth", slug: "corinth", county: "Alcorn", page: false },
    { name: "Holly Springs", slug: "holly-springs", county: "Marshall", page: false },
    { name: "Booneville", slug: "booneville", county: "Prentiss", page: false },
    { name: "Ripley", slug: "ripley", county: "Tippah", page: false },
    { name: "Amory", slug: "amory", county: "Monroe", page: false },
    { name: "Aberdeen", slug: "aberdeen", county: "Monroe", page: false },
    { name: "Houston", slug: "houston", county: "Chickasaw", page: false },
    { name: "Okolona", slug: "okolona", county: "Chickasaw", page: false },
    { name: "Fulton", slug: "fulton", county: "Itawamba", page: false },
    { name: "Calhoun City", slug: "calhoun-city", county: "Calhoun", page: false },
    { name: "Ashland", slug: "ashland", county: "Benton", page: false },
  ],

  /* Things that must NOT appear on the site. Kept here so nobody quietly
   * reintroduces them later.
   *
   * The first two are from 2026-08-24 ("hold off"). The rest are from the
   * client's texts on 2026-12-09, which narrowed the business to in-home
   * care for elderly and disabled adults, paid for by Medicaid. */
  withheldClaims: [
    "insured and bonded",
    "specific license or certification numbers",
    "IDD, autism, mental health, or behavior support services",
    "supervised or supported living, or any residential service",
    "home and community supports",
    "caregivers driving or transporting clients",
    "Medicare coverage of any kind",
    "long-term care insurance",
    "published rates or prices",
    "any other agency she has worked for",
  ],
} as const;

/* The three steps between "I should probably call someone" and someone
 * actually turning up. Families put this call off for months because they
 * do not know what happens next, so the site says it plainly. */
export const howItStarts = [
  {
    scene: "call" as const,
    accent: "pink",
    title: "You call",
    body: `You describe what is going on at home. ${site.firstName} asks what a normal day looks like and what has changed lately. No script, no pressure, and no obligation at the end of it.`,
  },
  {
    scene: "visit" as const,
    accent: "spruce",
    title: "We come to the house",
    body: "We meet the person who needs care, in their own home, alongside whoever else in the family wants to be there. Together we work out the hours and the help that would actually make a difference.",
  },
  {
    scene: "care" as const,
    accent: "green",
    title: "Care begins",
    body: "A caregiver starts on the schedule you agreed. If something is not working, you call and we change it. Needs shift over time and the schedule shifts with them.",
  },
];

/* Photography.
 *
 * The client asked for caregiver photos and cannot supply her own, so
 * these are generated images, made 2026-12-09. They illustrate the kind of
 * care described on the page. They do NOT show her staff, her clients, or
 * anyone's actual home, and nothing on the site may say or imply that they
 * do: no captions naming people, and none on the About page next to her
 * story. The footer carries a line saying so. If she ever supplies real
 * photographs, they replace these.
 *
 * All are 1600 x 1062. */
export const PHOTO_SIZE = { width: 1600, height: 1062 } as const;
export const PHOTOS = {
  hero: {
    src: "/photos/coffee-at-the-kitchen-table.jpg",
    alt: "A caregiver and an older woman laugh together over coffee at a kitchen table.",
  },
  whoWeServe: {
    src: "/photos/iced-tea-by-the-window.jpg",
    alt: "A caregiver hands a glass of iced tea to a man who uses a wheelchair, sitting by his living room window.",
  },
} as const;

export const countyNames = site.counties.map((c) => c.name);
export const countyCount = site.counties.length;
/* Spelled out, because the count appears mid-sentence all over the site.
 * Change this alongside the list above. */
export const countyCountWord = "thirteen";
export const countyCountWordCap = "Thirteen";

export const NAV = [
  { label: "Services", href: "/services" },
  { label: "Her Story", href: "/about" },
  { label: "Where We Go", href: "/service-area" },
  { label: "Medicaid", href: "/paying-for-care" },
  { label: "Answers", href: "/answers" },
  { label: "Contact", href: "/contact" },
];

/* Narrowed by the client 2026-12-09 to in-home care for elderly and
 * disabled adults only. The IDD, behavior support, supervised living, home
 * and community supports, and transportation services that used to be
 * listed here were removed at her request, and their old URLs redirect
 * (see next.config.ts). Caregivers do not drive clients. */
export const services = [
  {
    slug: "personal-care",
    photo: { src: "/photos/help-standing-with-a-walker.jpg", alt: "A caregiver steadies an older man by the arm as he stands up from his armchair with a walker." },
    accent: "pink",
    name: "Personal care",
    blurb:
      "Bathing, dressing, grooming, and help getting safely in and out of bed. The daily things that get harder to do alone.",
    forWhom:
      "Someone who is still at home and wants to stay there, but is no longer steady on their feet or can no longer manage washing and dressing without help.",
    includes: [
      "Bathing, showering, and help at the sink",
      "Dressing, grooming, and hair care",
      "Getting in and out of bed and chairs safely",
      "Walking assistance and fall prevention around the house",
      "Toileting and incontinence care, handled with dignity",
      "Medication reminders",
    ],
    note: "Personal care is hands-on but non-medical. We do not administer injections, change sterile dressings, or provide skilled nursing.",
  },
  {
    slug: "companion-care",
    photo: { src: "/photos/cards-on-the-porch.jpg", alt: "An older man laughs over a hand of cards with a caregiver on a screened porch." },
    accent: "ochre",
    name: "Companion care",
    blurb:
      "Someone in the house. Conversation, a shared meal, a hand of cards, and a person who notices when something is off.",
    forWhom:
      "Someone who is managing physically but is alone most of the day, and a family that has started worrying about what they would not hear about.",
    includes: [
      "Conversation and company through the day",
      "Shared meals rather than eating alone",
      "Cards, puzzles, television, reading aloud",
      "Walks and time outside when the weather allows",
      "A regular set of eyes on how they are really doing",
      "A phone call to you if something changes",
    ],
    note: "Isolation is not a small problem. A caregiver who is there three afternoons a week often catches a decline weeks before anyone else would.",
  },
  {
    slug: "meals-and-homemaking",
    photo: { src: "/photos/cooking-together.jpg", alt: "A caregiver stirs a pot on the stove and smiles at an older woman shelling peas at the kitchen table." },
    accent: "clay",
    name: "Meals and homemaking",
    blurb:
      "Cooking, laundry, dishes, and keeping the house in the condition they always kept it themselves.",
    forWhom:
      "Someone whose house has quietly gotten away from them, and who would be embarrassed to have you notice.",
    includes: [
      "Cooking and preparing meals, including for specific diets",
      "Grocery shopping and putting it away",
      "Laundry, bed changing, and ironing",
      "Dishes, kitchen, and bathroom cleaning",
      "Tidying, sorting mail, and taking out the trash",
    ],
    note: "Housekeeping is often the first thing to slip and the last thing anyone will ask for help with. It is a normal part of care, not an admission of anything.",
  },
  {
    slug: "respite-for-family",
    photo: { src: "/photos/reading-aloud.jpg", alt: "A caregiver reads aloud to an older woman resting in a recliner under a crocheted blanket." },
    accent: "wine",
    name: "In-home respite",
    blurb:
      "If you have been the one doing all of it, this is what lets you sleep, work, or leave town without worrying. The caregiver comes to them.",
    forWhom:
      "The daughter, son, or spouse who has become the full-time caregiver and is running out of room.",
    includes: [
      "Scheduled regular hours so you can work or rest",
      "Longer cover for a trip, a hospital stay, or a funeral",
      "Overnight and weekend availability",
      "Short-notice help when something comes up",
    ],
    note: "Family caregivers burn out, and when they do, the person they are caring for usually ends up in a facility. Respite is not a luxury.",
  },
] as const;

/* Who she serves, as of 2026-12-09: elderly and disabled adults, and
 * nobody else. */
export const WHO_WE_SERVE = [
  {
    id: "elderly",
    accent: "pink",
    name: "Older adults",
    body: "Someone who wants to stay in the house they know, and needs help with the parts of the day that have got harder. This is most of the families who call us.",
  },
  {
    id: "disabled",
    accent: "spruce",
    name: "Adults with disabilities",
    body: "Someone whose disability makes bathing, dressing, cooking, or keeping house hard to manage alone, and who would rather have help at home than move somewhere else to get it.",
  },
] as const;

export type Service = (typeof services)[number];

export const faqs = [
  {
    q: "How quickly can you start?",
    a: `Call ${site.phone} and ${site.firstName} will tell you honestly. For most families the first conversation happens the same day, and care can usually begin within a few days once we have met and agreed on a schedule.`,
    group: "Getting started",
  },
  {
    q: "What happens on the first call?",
    a: "You describe what is going on. We ask what a normal day looks like, what has changed recently, and what worries you most. If we are not the right fit, we will say so and point you somewhere else. Nobody is going to pressure you.",
    group: "Getting started",
  },
  {
    q: "Do we have to sign a long contract?",
    a: "No. Care is arranged around a schedule you agree to, and schedules change as needs change.",
    group: "Getting started",
  },
  {
    q: "Who exactly is coming into my mother's home?",
    a: `A caregiver ${site.firstName} has personally hired. This is a small local agency, not a franchise office assigning whoever is free. You will know who is coming, and if a caregiver is not the right match for your parent, tell us and we will change it.`,
    group: "Trust and safety",
  },
  {
    q: "What if they do not like the caregiver?",
    a: "Say so. This happens and it is nobody's fault. Personalities either fit or they do not. We would far rather change a caregiver than have your parent dread the doorbell.",
    group: "Trust and safety",
  },
  {
    q: "Are your caregivers background checked?",
    a: "TODO(client): confirm before publishing. Do not answer this question on the site until the client has cleared exactly what may be stated about screening, insurance, and bonding.",
    group: "Trust and safety",
    withheld: true,
  },
  {
    q: "Is this medical care?",
    a: "No. This is non-medical in-home care, meaning help with daily living rather than skilled nursing. We do not provide wound care, injections, or therapy. If those are needed, they come from a home health agency, and the two often run alongside each other.",
    group: "What we do",
  },
  {
    q: "Can a caregiver drive my mother to her appointments?",
    a: "No. Our caregivers do not drive clients anywhere. What they can do is have her washed, dressed, fed, and ready at the door when whoever is taking her arrives.",
    group: "What we do",
  },
  {
    q: "How many hours do we have to book?",
    a: "It depends on what they need. Some families start with a few hours a week for bathing and meals. Others need daily help or overnight cover. Start with what is actually a problem right now.",
    group: "What we do",
  },
  {
    q: "Can the schedule change later?",
    a: "Yes, and it usually does. Needs increase, families travel, someone comes home from the hospital. Tell us and we adjust.",
    group: "What we do",
  },
  {
    q: "Does Medicaid pay for this?",
    a: "Yes. We provide care through Mississippi Medicaid's Elderly and Disabled Waiver, which pays for help at home for people who qualify. Whether someone qualifies is decided by the Division of Medicaid, not by us, and we can walk you through how to apply.",
    group: "Paying for care",
  },
  {
    q: "What if we are not on Medicaid yet?",
    a: `Call ${site.phone} anyway. ${site.firstName} can tell you how the application works, who to ring first, and what to have ready.`,
    group: "Paying for care",
  },
] as const;
