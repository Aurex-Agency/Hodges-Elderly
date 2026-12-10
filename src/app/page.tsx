import Image from "next/image";
import Link from "next/link";
import Magnolia from "@/components/Magnolia";
import BloomingMagnolia from "@/components/motion/BloomingMagnolia";
import HeroBloom from "@/components/motion/HeroBloom";
import DriftingPetals from "@/components/motion/DriftingPetals";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import Stat from "@/components/motion/Stat";
import FigureScene from "@/components/FigureScene";
import ServicesExplorer from "@/components/ServicesExplorer";
import { CallButton, ClosingCta, Footer, Header } from "@/components/chrome";
import { guides } from "@/lib/guides";
import {
  PHOTOS,
  PHOTO_SIZE,
  WHO_WE_SERVE,
  countyCount,
  countyCountWord,
  countyCountWordCap,
  countyNames,
  howItStarts,
  site,
  services,
} from "@/lib/site";

const STATS = [
  { value: 14, suffix: "years", accent: "spruce", label: "of caregiving before she opened her own agency" },
  { value: countyCount, suffix: "counties", accent: "clay", label: "across North Mississippi, all locally served" },
  { value: null, suffix: "Founder-led", accent: "pink", label: `you talk to ${site.founder}, not a franchise office` },
];

export default function Home() {
  return (
    <>
      <Header />

      <main id="main">
        {/* Hero. There is no photography, so the bloom does the emotional
            work a photograph normally would — and it opens on arrival. */}
        <section className="relative overflow-hidden">
          {/* On narrow screens the text spans the full width, so a
              full-strength bloom behind it destroys legibility. There it
              becomes a faint, leafless corner accent instead. */}
          <div className="pointer-events-none absolute -right-28 -top-28 h-[17rem] w-[17rem] opacity-30 lg:hidden">
            <Magnolia className="h-full w-full -rotate-[14deg]" withLeaves={false} />
          </div>
          <HeroBloom className="pointer-events-none absolute -right-44 -top-20 hidden h-[54rem] w-[54rem] opacity-[0.88] lg:block" />

          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-14 sm:pb-28 sm:pt-20 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:pb-32 lg:pt-24">
            <RevealGroup className="max-w-2xl" stagger={0.09}>
              <RevealItem>
                <p className="flex items-center gap-3 text-base font-bold uppercase tracking-[0.18em] text-green">
                  <span className="h-px w-10 bg-green-soft" aria-hidden="true" />
                  In-home care across North Mississippi
                </p>
              </RevealItem>

              <RevealItem>
                <h1 className="mt-7 text-[2.6rem] leading-[1.06] sm:text-6xl lg:text-[4.1rem]">
                  You can&rsquo;t be there every day.
                  <span className="block text-pink">We can.</span>
                </h1>
              </RevealItem>

              <RevealItem>
                <p className="mt-7 max-w-xl text-2xl text-ink-soft">
                  In-home care for aging parents and grandparents across{" "}
                  {countyCountWord} counties around Tupelo, so they keep the home they know and
                  you stop lying awake about the days you can&rsquo;t be there.
                </p>
              </RevealItem>

              <RevealItem>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <CallButton />
                  <Link
                    href="/contact"
                    className="inline-flex min-h-[3.5rem] items-center px-2 text-xl font-semibold text-pink underline decoration-pink-soft decoration-2 underline-offset-[6px] transition-colors duration-200 hover:decoration-pink"
                  >
                    Ask a question first
                  </Link>
                </div>
              </RevealItem>

              <RevealItem>
                <p className="mt-6 text-lg text-ink-faint">
                  Serving {countyNames.slice(0, -1).join(", ")}, and{" "}
                  {countyNames.at(-1)} counties.
                </p>
              </RevealItem>
            </RevealGroup>

            {/* The first thing on the page, so it loads eagerly. The bloom
                stays behind it and shows around the edges. */}
            <Reveal delay={0.15}>
              <Image
                src={PHOTOS.hero.src}
                alt={PHOTOS.hero.alt}
                {...PHOTO_SIZE}
                priority
                sizes="(min-width: 1024px) 34rem, 100vw"
                className="aspect-[4/3] w-full rounded-panel border border-rule object-cover shadow-[0_24px_60px_-28px_rgba(20,50,40,0.45)]"
              />
            </Reveal>
          </div>
        </section>

        {/* Three things that are true today. */}
        <section className="border-y border-rule bg-mist/65">
          <div className="mx-auto grid max-w-6xl gap-px bg-rule sm:grid-cols-3">
            {STATS.map((s) => (
              <Stat
                key={s.suffix}
                value={s.value}
                suffix={s.suffix}
                label={s.label}
                accent={s.accent}
              />
            ))}
          </div>
        </section>

        {/* Openable in place: the "what does personal care actually cover"
            question gets answered without leaving the page. */}
        <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28 lg:py-40">
          <Reveal className="max-w-3xl">
            <h2 className="text-4xl lg:text-5xl">What we do in the home</h2>
            <p className="mt-5 text-2xl text-ink-soft">
              Non-medical care, built around what they actually need help with,
              not a package they have to fit into. Open any one to see what it
              covers.
            </p>
          </Reveal>

          <ServicesExplorer services={services} />
        </section>

        {/* Who we work with, and how it is paid for. */}
        <section className="border-y border-rule bg-mist/65">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28 lg:py-32">
            <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
              <Reveal>
                <h2 className="text-4xl lg:text-5xl">Who we work with</h2>
                <p className="mt-5 text-2xl text-ink-soft">
                  Elderly and disabled adults who want to stay in their own
                  home, and the families who have been holding things
                  together for them.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <Image
                  src={PHOTOS.whoWeServe.src}
                  alt={PHOTOS.whoWeServe.alt}
                  {...PHOTO_SIZE}
                  sizes="(min-width: 1024px) 34rem, 100vw"
                  className="aspect-[3/2] w-full rounded-panel border border-rule object-cover"
                />
              </Reveal>
            </div>

            <RevealGroup as="ul" className="mt-14 grid gap-8 sm:grid-cols-2" stagger={0.07}>
              {WHO_WE_SERVE.map((w) => (
                <RevealItem as="li" key={w.id}>
                  <div
                    style={
                      {
                        "--accent": `var(--color-${w.accent})`,
                        "--accent-wash": `var(--color-${w.accent}-wash)`,
                      } as React.CSSProperties
                    }
                    className="h-full rounded-panel border border-rule bg-page/75 p-8 transition-colors duration-300 hover:border-[var(--accent)] hover:bg-[var(--accent-wash)]"
                  >
                    <h3 className="font-display text-[1.55rem] font-bold leading-snug text-[var(--accent)]">
                      {w.name}
                    </h3>
                    <p className="mt-3 text-xl text-ink-soft">{w.body}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>

            <Reveal className="mt-12 rounded-panel border-2 border-green bg-green-wash p-8 sm:p-10">
              <h3 className="font-display text-[1.8rem] font-bold text-forest">
                Paid for by Medicaid
              </h3>
              <p className="mt-4 max-w-2xl text-xl text-ink-soft">
                We provide care through Mississippi Medicaid&rsquo;s Elderly
                and Disabled Waiver, which pays for help at home for people
                who qualify. There is often a waiting list, so the time to
                start is now. Call us and we will tell you what to do first.
              </p>
              <p className="mt-6">
                <Link
                  href="/paying-for-care"
                  className="text-xl font-semibold text-pink underline decoration-pink-soft decoration-2 underline-offset-[6px] transition-colors duration-200 hover:decoration-pink"
                >
                  How Medicaid pays for care at home
                </Link>
              </p>
            </Reveal>
          </div>
        </section>

        {/* The three steps between deciding to call and someone turning up.
            Families stall for months here, so it gets its own section. */}
        <section className="border-y border-rule bg-mist/65">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28 lg:py-40">
            <Reveal className="max-w-3xl">
              <h2 className="text-4xl lg:text-5xl">How it starts</h2>
              <p className="mt-5 text-2xl text-ink-soft">
                Most families put this call off for months because nobody tells
                them what happens next. Here is the whole of it.
              </p>
            </Reveal>

            <ol className="mt-16 grid gap-8 lg:grid-cols-3">
              {howItStarts.map((step, i) => (
                <Reveal as="li" key={step.scene} delay={i * 0.1}>
                  <div
                    style={
                      {
                        "--accent": `var(--color-${step.accent})`,
                        "--accent-wash": `var(--color-${step.accent}-wash)`,
                      } as React.CSSProperties
                    }
                    className="h-full rounded-panel border border-rule bg-page/75 p-8 transition-colors duration-300 hover:border-[var(--accent)]"
                  >
                    <FigureScene
                      name={step.scene}
                      accent={step.accent}
                      className="h-40 w-full"
                    />
                    <p className="mt-6 flex items-center gap-3 text-base font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
                      <span className="h-px w-8 bg-[var(--accent)]" aria-hidden="true" />
                      Step {i + 1}
                    </p>
                    <h3 className="mt-3 font-display text-[1.7rem] font-semibold text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-xl text-ink-soft">{step.body}</p>
                  </div>
                </Reveal>
              ))}
            </ol>

            <Reveal className="mt-12">
              <CallButton />
            </Reveal>
          </div>
        </section>

        {/* Her story — the strongest asset on the project. */}
        <section className="relative overflow-hidden bg-forest text-white">
          <DriftingPetals />
          <div className="pointer-events-none absolute -bottom-32 -right-24 h-[34rem] w-[34rem] opacity-[0.09]">
            <BloomingMagnolia className="h-full w-full rotate-[18deg]" withLeaves={false} />
          </div>

          <div className="relative mx-auto grid max-w-6xl gap-16 px-6 py-20 lg:grid-cols-[1fr_1.1fr] lg:py-28">
            <Reveal>
              <p className="text-base font-bold uppercase tracking-[0.18em] text-green-soft">
                Why this agency exists
              </p>
              <blockquote className="mt-8">
                <p className="font-display text-[2.1rem] leading-[1.24] sm:text-4xl">
                  &ldquo;Taking care of my grandmother was an eye-opener. That is
                  when I realized caring for people was my passion.&rdquo;
                </p>
                {/* Plain editorial attribution rather than an initials circle.
                    A circle of initials only ever reads as a portrait that
                    failed to load. When there is a real photograph of her,
                    it belongs here, and until then a rule and her name say
                    the same thing without pretending anything is missing.
                    TODO(client): her portrait goes here once we have one. */}
                <footer className="mt-9">
                  <span
                    className="block h-px w-16 bg-green-soft"
                    aria-hidden="true"
                  />
                  <span className="mt-5 block text-2xl font-semibold text-white">
                    {site.founder}
                  </span>
                  <span className="mt-1 block text-lg text-green-soft">
                    {site.founderTitle}
                  </span>
                </footer>
              </blockquote>
            </Reveal>

            <Reveal delay={0.12} className="space-y-7 text-xl leading-relaxed text-white/85 lg:pt-16">
              <p>
                Before there was an agency, there was a granddaughter looking
                after her grandmother through bone cancer. {site.firstName}{" "}
                learned this work the way most people in Mississippi learn it. At
                home, without being asked, because someone she loved needed
                her.
              </p>
              <p>
                She went on to spend fourteen years as a caregiver. She opened
                Hodges to do the work on her own terms:
                compassion, dignity, and a genuine passion for serving others.
              </p>
              <p>
                <Link
                  href="/about"
                  className="font-semibold text-white underline decoration-green-soft decoration-2 underline-offset-4 transition-colors duration-200 hover:decoration-white"
                >
                  Read more about {site.firstName}
                </Link>
              </p>
            </Reveal>
          </div>
        </section>

        {/* Service area, set as display type rather than a map or pill row. */}
        <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28 lg:py-40">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <Reveal>
              <h2 className="text-4xl lg:text-5xl">Where we go</h2>
              <p className="mt-5 text-xl text-ink-soft">
                {countyCountWordCap} counties, all within reach of Tupelo. If you are just
                outside the line, call anyway. {site.firstName} will tell you
                honestly whether she can serve you.
              </p>
              <div className="mt-8">
                <CallButton variant="outline" />
              </div>
            </Reveal>

            <RevealGroup as="ul" className="grid grid-cols-2 gap-x-8 sm:grid-cols-3" stagger={0.05}>
              {site.counties.map((county) => (
                <RevealItem as="li" key={county.name}>
                  <Link
                    href={county.href}
                    style={
                      {
                        "--accent": `var(--color-${county.accent})`,
                        "--accent-wash": `var(--color-${county.accent}-wash)`,
                      } as React.CSSProperties
                    }
                    className="group block border-b-2 border-rule px-3 py-4 transition-colors duration-200 hover:border-[var(--accent)] hover:bg-[var(--accent-wash)]"
                  >
                    <span className="font-display text-[1.7rem] font-semibold text-ink transition-colors duration-200 group-hover:text-[var(--accent)]">
                      {county.name}
                    </span>
                    <span className="mt-0.5 block text-base uppercase tracking-wider text-ink-faint transition-colors duration-200 group-hover:text-[var(--accent)]">
                      County
                    </span>
                  </Link>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          <p className="mt-12 max-w-3xl text-lg text-ink-faint">
            Including {site.towns.map((t) => t.name).join(", ")}.
          </p>
        </section>

        {/* Guides. Placed after the service area rather than higher up:
            somebody ready to call should not have to scroll past reading
            material to find the phone number. But the people who are not
            ready to call yet are the majority, and this is what they came
            for. */}
        <section className="border-t border-rule bg-mist/65">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
            <Reveal className="max-w-3xl">
              <h2 className="text-4xl lg:text-5xl">
                Working out what to do next?
              </h2>
              <p className="mt-5 text-2xl text-ink-soft">
                Plain guides to the things nobody explains: how Medicaid pays
                for care at home, and how to tell when help is needed.
              </p>
            </Reveal>

            <RevealGroup as="ul" className="mt-14 grid gap-8 lg:grid-cols-3" stagger={0.08}>
              {guides.slice(0, 3).map((g) => (
                <RevealItem as="li" key={g.slug}>
                  <Link
                    href={`/guides/${g.slug}`}
                    style={
                      {
                        "--accent": `var(--color-${g.accent})`,
                        "--accent-wash": `var(--color-${g.accent}-wash)`,
                      } as React.CSSProperties
                    }
                    className="group flex h-full flex-col rounded-panel border border-rule bg-page/75 p-8 transition-colors duration-300 hover:border-[var(--accent)] hover:bg-[var(--accent-wash)]"
                  >
                    <span className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                      <span className="h-px w-8 bg-[var(--accent)]" aria-hidden="true" />
                      {g.readMinutes} minute read
                    </span>
                    <h3 className="mt-4 font-display text-[1.6rem] font-bold leading-snug text-ink transition-colors duration-200 group-hover:text-[var(--accent)]">
                      {g.title}
                    </h3>
                    <p className="mt-3 flex-1 text-lg text-ink-soft">{g.dek}</p>
                  </Link>
                </RevealItem>
              ))}
            </RevealGroup>

            <Reveal className="mt-12">
              <Link
                href="/guides"
                className="text-xl font-semibold text-pink underline decoration-pink-soft decoration-2 underline-offset-[6px] transition-colors duration-200 hover:decoration-pink"
              >
                Read all guides
              </Link>
            </Reveal>
          </div>
        </section>

        <ClosingCta />
      </main>

      <Footer />
    </>
  );
}
