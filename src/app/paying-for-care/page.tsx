import type { Metadata } from "next";
import Link from "next/link";
import { CallButton, ClosingCta, Footer, Header, PageHero } from "@/components/chrome";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Paying for In-Home Care with Medicaid",
  description:
    "We provide in-home care through Mississippi Medicaid's Elderly and Disabled Waiver. What it covers, who qualifies, and how to start.",
  alternates: { canonical: "/paying-for-care" },
};

/* Rebuilt 2026-12-09 at the client's request: Medicaid only. No rates, no
 * prices, and no other payment routes are to appear on this page. See
 * site.withheldClaims. */

const linkClass =
  "font-semibold text-pink underline decoration-pink-soft decoration-2 underline-offset-4 transition-colors duration-200 hover:decoration-pink";

const STEPS = [
  {
    title: "Someone has to qualify",
    body: "The Elderly and Disabled Waiver is for adults 21 and over who need the level of care a nursing home provides, and who meet Medicaid's income and asset limits. The Mississippi Division of Medicaid decides that, not us and not any other agency.",
  },
  {
    title: "A case management team builds the plan",
    body: "Everyone on the waiver is assigned a registered nurse and a licensed social worker through their regional office. They assess what help is needed and write a plan of care that says how much of it Medicaid will cover.",
  },
  {
    title: "You choose who provides the care",
    body: `Once there is a plan of care, the family chooses a provider. Tell your case manager you want ${site.name}, or call us and we will tell you what to ask for.`,
  },
];

export default function PayingForCare() {
  return (
    <>
      <Header />
      <main id="main">
        <PageHero
          eyebrow="Medicaid"
          title="Care at home, paid for by Medicaid."
          lede="We provide in-home care through Mississippi Medicaid's Elderly and Disabled Waiver. Here is how that works."
        />

        <section className="mx-auto max-w-3xl px-6 py-16 sm:py-24 lg:py-28">
          <div className="space-y-7 text-xl leading-relaxed text-ink-soft">
            <h2 className="text-[2.1rem] text-ink">What the waiver is</h2>
            <p>
              Medicaid will pay for a nursing home for someone who needs that
              level of care. The Elderly and Disabled Waiver is Medicaid
              agreeing to pay for help at home instead, so the person can stay
              where they are. It covers the things we do: help with bathing
              and dressing, meals, keeping the house, and time off for the
              family member who has been doing all of it.
            </p>
          </div>

          <ol className="mt-12 space-y-8">
            {STEPS.map((step, i) => (
              <li key={step.title} className="border-t border-rule pt-7">
                <div className="flex gap-5">
                  {/* text-pink, not text-pink-soft. The soft tone is a
                      decoration colour and fails contrast as a numeral. */}
                  <span className="font-display text-[1.7rem] text-pink tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.7rem] font-semibold text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-xl text-ink-soft">{step.body}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-12 text-xl text-ink-soft">
            The full walk-through, including the income limits and the phone
            numbers for the local offices, is in our guide on{" "}
            <Link
              href="/guides/elderly-and-disabled-waiver-north-mississippi"
              className={linkClass}
            >
              how to apply for the waiver in North Mississippi
            </Link>
            .
          </p>
        </section>

        <section className="border-y border-rule bg-mist/65">
          <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
            <h2 className="text-[2.1rem]">Start now, and call us first</h2>
            <div className="mt-6 space-y-7 text-xl text-ink-soft">
              <p>
                There is often a long waiting list for the waiver, so the
                best time to start is before you are desperate for the help.
                You do not have to work it out alone. Call us, whether or not
                you are on Medicaid yet, and {site.firstName} will tell you
                how the application works, who to ring first, and what to
                have ready for the assessment.
              </p>
              <p>
                If we are not the right agency for your situation, we will say
                so.
              </p>
              <p>
                If there is military service in the family, there may also be
                a VA benefit worth asking about. Our guide to{" "}
                <Link
                  href="/guides/va-aid-and-attendance-for-in-home-care"
                  className={linkClass}
                >
                  VA Aid and Attendance
                </Link>{" "}
                explains who qualifies and who files the claim for free.
              </p>
              <div>
                <CallButton />
              </div>
              <p>
                <Link href="/answers" className={linkClass}>
                  More questions families ask
                </Link>
              </p>
            </div>
          </div>
        </section>

        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
