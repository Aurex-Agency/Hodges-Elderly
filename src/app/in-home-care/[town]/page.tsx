import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CallButton, ClosingCta, Footer, Header, PageHero } from "@/components/chrome";
import { countyCountWord, services, site, waiverDistrictFor } from "@/lib/site";

const townPages = site.towns.filter((t) => t.page);

/* Deliberately does not name local hospitals, facilities, or landmarks.
 * Those are strong local-SEO signals, but only if verified — and stating
 * an unverified relationship with a named institution is worse than a
 * slightly plainer page. Distances are approximate travel times from
 * Tupelo. TODO(client): supply real local detail. */
const TOWN_COPY: Record<string, { intro: string; local: string }> = {
  tupelo: {
    intro:
      "Tupelo is where the agency is based, and we serve families in town and across Lee County.",
    local:
      "As the largest city in the region, Tupelo is also where most families in the surrounding counties come for medical appointments. If your family member lives here, we can build the schedule around the days they have somewhere to be, so they are up, dressed, and ready when their lift arrives.",
  },
  "new-albany": {
    intro:
      "New Albany sits about half an hour north of Tupelo, and we serve families throughout Union County.",
    local:
      "Families in smaller towns often have fewer options and end up driving further for help. That is exactly the situation in-home care is meant to solve. The care comes to the house instead of the house emptying out.",
  },
  pontotoc: {
    intro:
      "Pontotoc is a short drive west of Tupelo, and we serve families across Pontotoc County.",
    local:
      "A lot of families here have someone in the next town over who helps when they can. In-home care fills the days in between, so the person doing the driving is not carrying all of it alone.",
  },
  oxford: {
    intro:
      "Oxford is about an hour west of Tupelo, and we serve families in town and across Lafayette County.",
    local:
      "Plenty of families here have a parent out in the county and children who work in town, or who moved away altogether. A caregiver on a regular schedule means someone is in the house on the days nobody else can be, and somebody calls you if anything changes.",
  },
  corinth: {
    intro:
      "Corinth is about an hour north of Tupelo, and we serve families across Alcorn County.",
    local:
      "This far north, a lot of the help on offer comes from a long way off. We are a North Mississippi agency, founded and run in Tupelo, and the person who answers the phone is the person who owns it.",
  },
  "holly-springs": {
    intro:
      "Holly Springs is about an hour northwest of Tupelo, and we serve families across Marshall County.",
    local:
      "Marshall County families are often caught between looking toward Memphis and looking toward Tupelo for help. Care at home means nobody has to choose. The caregiver comes to the house, on a schedule built around the person who lives in it.",
  },
  booneville: {
    intro:
      "Booneville is about half an hour north of Tupelo, and we serve families across Prentiss County.",
    local:
      "In a town this size, most people would rather be looked after by someone local than by a call center. You talk to the founder directly, and you know who is coming to the house before they arrive.",
  },
  ripley: {
    intro:
      "Ripley is under an hour northwest of Tupelo, and we serve families across Tippah County.",
    local:
      "Out in Tippah County, a parent living alone can go days without anyone coming by. A caregiver three or four times a week changes that. Someone sees how they are really doing, and the house, the meals, and the washing stop piling up.",
  },
  amory: {
    intro:
      "Amory is about half an hour southeast of Tupelo, and we serve families across Monroe County, including Aberdeen.",
    local:
      "A lot of what we do here is steady, ordinary help: getting someone bathed and dressed in the morning, a hot meal on the table, the house kept the way they always kept it. It is usually what makes staying at home possible.",
  },
  fulton: {
    intro:
      "Fulton is about twenty minutes east of Tupelo, and we serve families across Itawamba County.",
    local:
      "Being this close to Tupelo makes it easy for us to stay close to the families we serve here, including when a schedule has to change because someone has come home from the hospital or a family member has been called away.",
  },
  ashland: {
    intro:
      "Ashland is about an hour northwest of Tupelo, and we serve families across Benton County.",
    local:
      "Benton County is small and spread out, and help can feel a long way off. Care at home closes that distance. The caregiver comes to the house, and when you call us you are talking to the owner.",
  },
  "calhoun-city": {
    intro:
      "Calhoun City is under an hour southwest of Tupelo, and we serve families across Calhoun County.",
    local:
      "A lot of families in Calhoun County are looking after someone on their own, with the nearest relative a county or two away. Regular help with bathing, meals, and the house is often what keeps that arrangement going.",
  },
  houston: {
    intro:
      "Houston is about forty minutes southwest of Tupelo, and we serve families across Chickasaw County, including Okolona.",
    local:
      "Families here are used to doing for their own, and many have been doing it alone for a long time before they call. A few regular hours of help is often what lets a daughter or a husband keep going without wearing out.",
  },
};

export function generateStaticParams() {
  return townPages.map((t) => ({ town: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ town: string }>;
}): Promise<Metadata> {
  const { town } = await params;
  const t = townPages.find((x) => x.slug === town);
  if (!t) return {};
  return {
    title: `In-Home Care in ${t.name}, MS`,
    description: `Non-medical in-home care for elderly and disabled adults in ${t.name} and ${t.county} County, Mississippi. Locally founded and founder-led.`,
    alternates: { canonical: `/in-home-care/${t.slug}` },
  };
}

export default async function TownPage({
  params,
}: {
  params: Promise<{ town: string }>;
}) {
  const { town } = await params;
  const t = townPages.find((x) => x.slug === town);
  if (!t) notFound();

  const copy = TOWN_COPY[t.slug];
  const district = waiverDistrictFor(t.county);
  const otherTowns = townPages.filter((x) => x.slug !== t.slug);
  const url = `${site.url}/in-home-care/${t.slug}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `In-home care in ${t.name}, Mississippi`,
      description: `Non-medical in-home care for elderly and disabled adults in ${t.name} and ${t.county} County, Mississippi.`,
      url,
      serviceType: "Non-medical in-home care",
      provider: { "@type": "LocalBusiness", "@id": `${site.url}/#business` },
      areaServed: [
        { "@type": "City", name: `${t.name}, Mississippi` },
        {
          "@type": "AdministrativeArea",
          name: `${t.county} County, Mississippi`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        {
          "@type": "ListItem",
          position: 2,
          name: "Where we go",
          item: `${site.url}/service-area`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: `In-home care in ${t.name}`,
          item: url,
        },
      ],
    },
  ];

  return (
    <>
      <Header />
      <main id="main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <PageHero
          eyebrow={`${t.county} County`}
          title={`In-home care in ${t.name}, Mississippi`}
          lede={copy.intro}
        />

        <section className="mx-auto max-w-6xl px-6 py-16 sm:py-24 lg:py-32">
          <div className="grid gap-16 lg:grid-cols-[1.1fr_1fr]">
            <div className="space-y-7 text-xl leading-relaxed text-ink-soft">
              <p className="text-2xl text-ink">
                Hodges Elderly and Disable Services provides non-medical
                in-home care to elderly and disabled adults in {t.name} and
                throughout {t.county} County.
              </p>
              <p>{copy.local}</p>
              <p>
                We are not a franchise branch. {site.founder} founded this
                agency, hires every caregiver personally, and answers the phone
                when you call. If something is not working with your
                parent&rsquo;s care, you are talking to the owner about it.
              </p>
              <p>
                <Link
                  href="/about"
                  className="font-semibold text-pink underline decoration-pink-soft decoration-2 underline-offset-4 transition-colors duration-200 hover:decoration-pink"
                >
                  Read {site.firstName}&rsquo;s story
                </Link>
              </p>
            </div>

            <div className="rounded-panel border border-rule bg-mist/70 p-10">
              <h2 className="text-[1.7rem]">Start with a phone call</h2>
              <p className="mt-4 text-xl text-ink-soft">
                Tell us what a normal day looks like in {t.name} and what has
                changed. No script, no pressure.
              </p>
              <div className="mt-7">
                <CallButton />
              </div>
              <p className="mt-5 text-lg text-ink-faint">
                Or{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-pink underline decoration-pink-soft decoration-2 underline-offset-4"
                >
                  send a message
                </Link>{" "}
                and we will get back to you.
              </p>
            </div>
          </div>
        </section>

        {/* The one genuinely local fact that differs by county: which
            regional office handles the Medicaid waiver. */}
        <section className="border-t border-rule">
          <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
            <h2 className="text-[2.1rem]">
              Paying for care in {t.county} County
            </h2>
            <div className="mt-6 space-y-7 text-xl leading-relaxed text-ink-soft">
              <p>
                We provide care through Mississippi Medicaid&rsquo;s Elderly
                and Disabled Waiver, which pays for help at home for people
                who qualify. In {t.county} County the waiver&rsquo;s case
                management is handled by {district.name}, based in{" "}
                {district.town}. Their number is{" "}
                <strong className="font-bold text-ink">{district.phone}</strong>
                .
              </p>
              <p>
                There is often a waiting list for the waiver, so the time to
                start is now. Call us on {site.phone} and we will tell you who
                to ring first and what to have ready. Or read{" "}
                <Link
                  href="/guides/elderly-and-disabled-waiver-north-mississippi"
                  className="font-semibold text-pink underline decoration-pink-soft decoration-2 underline-offset-4 transition-colors duration-200 hover:decoration-pink"
                >
                  how to apply for the waiver in North Mississippi
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <section className="border-y border-rule bg-mist/65">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
            <h2 className="text-[2.1rem]">What we help with in {t.name}</h2>
            <ul className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <li key={s.slug} className="border-b border-rule pb-4">
                  <Link
                    href={`/services/${s.slug}`}
                    className="font-display text-2xl font-semibold text-ink transition-colors duration-200 hover:text-pink"
                  >
                    {s.name}
                  </Link>
                  <p className="mt-1.5 text-lg text-ink-soft">{s.blurb}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-14 sm:py-20">
          <h2 className="text-[1.7rem]">Nearby</h2>
          <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
            {otherTowns.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/in-home-care/${o.slug}`}
                  className="text-xl text-ink-soft underline decoration-rule decoration-2 underline-offset-4 transition-colors duration-200 hover:text-pink hover:decoration-pink-soft"
                >
                  In-home care in {o.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/service-area"
                className="text-xl text-ink-soft underline decoration-rule decoration-2 underline-offset-4 transition-colors duration-200 hover:text-pink hover:decoration-pink-soft"
              >
                All {countyCountWord} counties
              </Link>
            </li>
          </ul>
        </section>

        <ClosingCta
          title={`Caring for someone in ${t.name}?`}
          body="One conversation about what is going on at home. If we are not the right fit, we will tell you that too."
        />
      </main>
      <Footer />
    </>
  );
}
