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
    { name: "Alcorn", accent: "green", href: "/in-home-care/corinth" },
    { name: "Benton", accent: "pink", href: "/in-home-care/ashland" },
    { name: "Calhoun", accent: "spruce", href: "/in-home-care/calhoun-city" },
    { name: "Chickasaw", accent: "clay", href: "/in-home-care/houston" },
    { name: "Itawamba", accent: "ochre", href: "/in-home-care/fulton" },
    { name: "Lafayette", accent: "wine", href: "/in-home-care/oxford" },
    { name: "Lee", accent: "green", href: "/in-home-care/tupelo" },
    { name: "Marshall", accent: "pink", href: "/in-home-care/holly-springs" },
    { name: "Monroe", accent: "spruce", href: "/in-home-care/amory" },
    { name: "Pontotoc", accent: "clay", href: "/in-home-care/pontotoc" },
    { name: "Prentiss", accent: "ochre", href: "/in-home-care/booneville" },
    { name: "Tippah", accent: "wine", href: "/in-home-care/ripley" },
    { name: "Union", accent: "green", href: "/in-home-care/new-albany" },
  ],

  towns: [
    { name: "Tupelo", slug: "tupelo", county: "Lee", page: true },
    { name: "New Albany", slug: "new-albany", county: "Union", page: true },
    { name: "Pontotoc", slug: "pontotoc", county: "Pontotoc", page: true },
    { name: "Oxford", slug: "oxford", county: "Lafayette", page: true },
    { name: "Corinth", slug: "corinth", county: "Alcorn", page: true },
    { name: "Holly Springs", slug: "holly-springs", county: "Marshall", page: true },
    { name: "Booneville", slug: "booneville", county: "Prentiss", page: true },
    { name: "Ripley", slug: "ripley", county: "Tippah", page: true },
    { name: "Amory", slug: "amory", county: "Monroe", page: true },
    { name: "Aberdeen", slug: "aberdeen", county: "Monroe", page: false },
    { name: "Houston", slug: "houston", county: "Chickasaw", page: true },
    { name: "Okolona", slug: "okolona", county: "Chickasaw", page: false },
    { name: "Fulton", slug: "fulton", county: "Itawamba", page: true },
    { name: "Calhoun City", slug: "calhoun-city", county: "Calhoun", page: true },
    { name: "Ashland", slug: "ashland", county: "Benton", page: true },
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
    /* Errands are back as of 2026-12-10. Caregivers run them alone. */
    "caregivers driving or transporting clients",
    /* One exception, asked for 2026-12-10: the Medicaid answer on the
     * Answers page says in one line that Medicare is a different program. */
    "Medicare, other than the single line in the Medicaid FAQ",
    "long-term care insurance",
    "published rates or prices",
    "any other agency she has worked for",
  ],
} as const;

/* The three steps between "I should probably call someone" and someone
 * actually turning up.
 *
 * Reworded 2026-12-10 at the client's request: there is a long waiting
 * list for the waiver, so the site must not promise that care starts in
 * days. The message is "start the process now, and call us for help with
 * it". She wants to be the people families ring about the waiver. Families put this call off for months because they
 * do not know what happens next, so the site says it plainly. */
export const howItStarts = [
  {
    scene: "call" as const,
    accent: "pink",
    title: "You call us first",
    body: `You describe what is going on at home. ${site.firstName} asks what a normal day looks like and what has changed lately, and tells you where you stand with Medicaid. No script, no pressure, and no obligation at the end of it.`,
  },
  {
    scene: "visit" as const,
    accent: "spruce",
    title: "We help you get the process moving",
    body: "Care is paid for through the Medicaid waiver, and there is often a waiting list for it. So the time to start is now. We tell you who to call, what to have ready, and what happens at the assessment, and you can ring us with questions the whole way through.",
  },
  {
    scene: "care" as const,
    accent: "green",
    title: "Care begins",
    body: "Once the waiver is approved and you have chosen us, we meet your family member at home and a caregiver starts on the schedule in the plan of care. If something is not working, you call and we change it.",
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

/* The regional office that runs Medicaid waiver case management for each
 * county. Three Rivers' counties and numbers are from trpdd.com; Northeast
 * Mississippi's counties and number are from its own contact page. */
export const WAIVER_DISTRICTS = {
  threeRivers: {
    name: "Three Rivers Planning and Development District",
    town: "Pontotoc",
    phone: "662-489-2415",
    counties: ["Calhoun", "Chickasaw", "Itawamba", "Lafayette", "Lee", "Monroe", "Pontotoc", "Union"],
  },
  northeast: {
    name: "Northeast Mississippi Planning and Development District",
    town: "Booneville",
    phone: "662-728-6248",
    counties: ["Alcorn", "Benton", "Marshall", "Prentiss", "Tippah"],
  },
} as const;

export const waiverDistrictFor = (county: string) =>
  (WAIVER_DISTRICTS.northeast.counties as readonly string[]).includes(county)
    ? WAIVER_DISTRICTS.northeast
    : WAIVER_DISTRICTS.threeRivers;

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
    faqs: [
      {
        q: "Is personal care the same as nursing?",
        a: "No. Personal care is hands-on help with bathing, dressing, grooming, and moving around safely. It does not include wound care, injections, or anything else that needs a nurse.",
      },
      {
        q: "My father is embarrassed about needing help to bathe. How do you handle that?",
        a: "Slowly, and on his terms. A good caregiver lets him do everything he can still do himself, keeps him covered, and does not make conversation out of it. Most people are far more comfortable by the second or third visit.",
      },
      {
        q: "Does Medicaid cover personal care at home?",
        a: "For people who qualify, yes. Personal care is one of the services under Mississippi Medicaid's Elderly and Disabled Waiver.",
      },
    ],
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
    faqs: [
      {
        q: "What does a companion actually do all day?",
        a: "Whatever an ordinary day would hold if they had company: talk, share a meal, play cards, watch a program together, sit on the porch. And notice how they are doing, which is the part families cannot do from a distance.",
      },
      {
        q: "My mother says she does not need company. Is this worth it?",
        a: "Often the people who say that are the ones who have stopped seeing anyone. Start with a short visit a couple of times a week and let her decide once she has met the person.",
      },
      {
        q: "Will you tell us if something seems wrong?",
        a: "Yes. If she seems confused, is not eating, or something in the house has changed, we call you.",
      },
    ],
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
    faqs: [
      {
        q: "Can you cook for a particular diet?",
        a: "Yes. Tell us what the doctor has asked for, such as low salt or soft food, and what they actually like to eat. Both matter.",
      },
      {
        q: "Do you do heavy cleaning?",
        a: "No. This is the everyday upkeep of a home: dishes, laundry, beds, bathrooms, kitchen, floors, and trash. It is not deep cleaning, yard work, or repairs.",
      },
      {
        q: "Can the caregiver run errands?",
        a: "Yes. The caregiver can shop for groceries, pick up a prescription, and take care of other errands. They go on their own. Caregivers do not take clients along in the car.",
      },
    ],
    photo: { src: "/photos/cooking-together.jpg", alt: "A caregiver stirs a pot on the stove and smiles at an older woman shelling peas at the kitchen table." },
    accent: "clay",
    name: "Meals, homemaking, and errands",
    blurb:
      "Cooking, laundry, dishes, errands, and keeping the house in the condition they always kept it themselves.",
    forWhom:
      "Someone whose house has quietly gotten away from them, and who would be embarrassed to have you notice.",
    includes: [
      "Cooking and preparing meals, including for specific diets",
      "Grocery shopping and putting it away",
      "Pharmacy pickups and other errands",
      "Laundry, bed changing, and ironing",
      "Dishes, kitchen, and bathroom cleaning",
      "Tidying, sorting mail, and taking out the trash",
    ],
    note: "Housekeeping is often the first thing to slip and the last thing anyone will ask for help with. It is a normal part of care, not an admission of anything.",
  },
  {
    slug: "respite-for-family",
    faqs: [
      {
        q: "What is respite care?",
        a: "It is cover for the family member who does the caring. A caregiver comes to the house and takes over for a few hours, a day, or longer, so you can work, rest, or be somewhere else without worrying.",
      },
      {
        q: "How much notice do you need?",
        a: "Regular hours are easiest to arrange, so call as soon as you know you want them. If something comes up suddenly, call anyway and we will tell you straight what we can do.",
      },
      {
        q: "Does Medicaid cover respite?",
        a: "In-home respite is one of the services listed under Mississippi Medicaid's Elderly and Disabled Waiver. How much is covered is set in the person's plan of care.",
      },
    ],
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
 * nobody else. Veterans are listed because many of her clients are
 * veterans, not because they are a separate group: they are elderly or
 * disabled adults who may also have a VA benefit worth asking about. */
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
  {
    id: "veterans",
    accent: "green",
    name: "Veterans",
    body: "North Mississippi has a lot of veterans, and many never claim benefits they have earned. We serve elderly and disabled veterans and their surviving spouses, and we will point you at the people who file those claims for free.",
  },
] as const;

export type Service = (typeof services)[number];

export const faqs = [
  {
    q: "How soon can care start?",
    a: `It depends on where you are with Medicaid. Care is paid for through the Elderly and Disabled Waiver, and there is often a waiting list for it, so the most useful thing you can do is start the process now. Call ${site.phone} and ${site.firstName} will tell you honestly where you stand and what to do first.`,
    group: "Getting started",
  },
  {
    q: "What happens on the first call?",
    a: "You describe what is going on. We ask what a normal day looks like, what has changed recently, and what worries you most. Then we tell you how the Medicaid waiver works, who to call, and what to have ready. If we are not the right fit, we will say so and point you somewhere else. Nobody is going to pressure you.",
    group: "Getting started",
  },
  {
    q: "Can you help us with the Medicaid waiver process?",
    a: `Yes, and you do not have to be a client to ask. Families ring us all the time just to understand how the waiver works. We cannot decide who qualifies, because the Division of Medicaid does that, but we can explain each step, tell you which office covers your county, and help you get ready for the assessment. Call ${site.phone}.`,
    group: "Getting started",
  },
  {
    q: "Which counties do you serve?",
    a: `${countyNames.slice(0, -1).join(", ")}, and ${countyNames.at(-1)} counties, all in North Mississippi. If you are just outside one of them, call anyway and we will tell you honestly whether we can reach you.`,
    group: "Getting started",
  },
  {
    q: "Do we need a doctor's referral to call you?",
    a: "No. Anyone can call, including a son or daughter who is only starting to look into it. If care is going to be paid for through the Medicaid waiver, there is an assessment as part of that process, and we can explain how it works.",
    group: "Getting started",
  },
  {
    q: "Do we have to sign a long contract?",
    a: "No. Care is arranged around a schedule you agree to, and schedules change as needs change.",
    group: "Getting started",
  },
  {
    q: "Who exactly is coming into my family member's home?",
    a: `A caregiver ${site.firstName} has personally hired. This is a small local agency, not a franchise office assigning whoever is free. You will know who is coming, and if a caregiver is not the right match for your family member, tell us and we will change it.`,
    group: "Trust and safety",
  },
  {
    q: "What if they do not like the caregiver?",
    a: "Say so. This happens and it is nobody's fault. Personalities either fit or they do not. We would far rather change a caregiver than have your family member dread the doorbell.",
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
    q: "Can a caregiver drive my family member to appointments?",
    a: "No. Our caregivers do not drive clients anywhere. What they can do is have them washed, dressed, fed, and ready at the door when whoever is taking them arrives.",
    group: "What we do",
  },
  {
    q: "Do your caregivers run errands?",
    a: "Yes. A caregiver can do the grocery shopping, pick up a prescription, and take care of other errands for the person they look after. They go on their own. They do not take clients along in the car.",
    group: "What we do",
  },
  {
    q: "Do you give medications?",
    a: "We remind. A caregiver can prompt someone to take what is already set out for them and tell you if a dose was missed. We do not administer medication, fill pill organizers from the bottles, or give injections. That is nursing, and it belongs with a nurse.",
    group: "What we do",
  },
  {
    q: "Can you help someone who uses a wheelchair or a walker?",
    a: "Yes. Helping someone get safely in and out of bed, a chair, and the bathroom is a large part of personal care, and so is being close by when they are on their feet.",
    group: "What we do",
  },
  {
    q: "Will it be the same caregiver each time?",
    a: "That is what we work toward, because a familiar face is half of what makes this work. When a regular caregiver is off, we tell you who is coming so that nobody opens the door to a stranger.",
    group: "What we do",
  },
  {
    q: "Can the schedule change later?",
    a: "Yes, and it usually does. Needs increase, families travel, someone comes home from the hospital. Tell us and we adjust.",
    group: "What we do",
  },
  {
    q: "Do you work with veterans?",
    a: "Yes. A lot of families here have a veteran or a surviving spouse who has never claimed a VA benefit they may be owed. We are not a VA provider and we do not file claims, but we will point you at the county veterans service officers who do it for free.",
    group: "Paying for care",
  },
  {
    q: "Does Medicaid pay for this?",
    a: "Yes. We provide care through Mississippi Medicaid's Elderly and Disabled Waiver, which pays for help at home for people who qualify. Whether someone qualifies is decided by the Division of Medicaid, not by us, and we can walk you through how to apply. Medicare is a different program, and it does not pay for this kind of ongoing help at home.",
    group: "Paying for care",
  },
  {
    q: "My family member already has Medicaid. Are they on the waiver?",
    a: "Not automatically. Regular Medicaid and the Elderly and Disabled Waiver are two different things. The waiver has its own assessment, which looks at whether they need the level of care a nursing home provides. Their case worker, or the regional office for their county, can tell you whether they have been assessed.",
    group: "Paying for care",
  },
  {
    q: "Who do we call to apply for the waiver?",
    a: "Mississippi Access to Care on 1-844-822-4622, or the regional office for the county the person lives in. For most of our counties that is Three Rivers Planning and Development District on 662-489-2415. For Alcorn, Benton, Marshall, Prentiss, and Tippah it is Northeast Mississippi Planning and Development District on 662-728-6248.",
    group: "Paying for care",
  },
  {
    q: "How long does it take to be approved?",
    a: "Nobody can honestly give you a date, because it depends on how quickly the Medicaid side clears and how long the waiting list is at the time. It can be a long wait. That is the reason to start now, even if you are not sure you need help yet.",
    group: "Paying for care",
  },
  {
    q: "Can we choose which agency provides the care?",
    a: `Yes. Once there is a plan of care, the family chooses the provider. Tell your case manager you want ${site.name}, or call us and we will tell you what to ask for.`,
    group: "Paying for care",
  },
  {
    q: "What if we are not on Medicaid yet?",
    a: `Call ${site.phone} anyway, and sooner is better, because the waiver often has a waiting list. ${site.firstName} can tell you how the application works, who to ring first, and what to have ready.`,
    group: "Paying for care",
  },
] as const;
