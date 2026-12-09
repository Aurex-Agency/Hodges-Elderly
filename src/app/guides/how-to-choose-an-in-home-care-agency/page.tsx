import type { Metadata } from "next";
import {
  A,
  Callout,
  GuideShell,
  H2,
  LI,
  Lead,
  NotAdvice,
  P,
  UL,
} from "@/components/guide";
import { guideBySlug } from "@/lib/guides";
import { guideMetadata } from "@/lib/guide-meta";
import { countyCountWord, site } from "@/lib/site";

const guide = guideBySlug("how-to-choose-an-in-home-care-agency")!;

export const metadata: Metadata = guideMetadata(guide);

const SOURCES = [
  {
    label:
      "Family Caregiver Alliance, Hiring In-Home Help (what an agency handles, and what to ask one)",
    href: "https://www.caregiver.org/resource/hiring-home-help/",
  },
  {
    label:
      "National Institute on Aging, Services for Older Adults Living at Home",
    href: "https://www.nia.nih.gov/health/caregiving/services-older-adults-living-home",
  },
  {
    label:
      "Mississippi Access to Care Network, programs and services, including the Elderly and Disabled Waiver",
    href: "https://www.mississippiaccesstocare.org/HelpInfo/ProgramsServices",
  },
  {
    label:
      "Three Rivers Planning and Development District, Medicaid Waiver case management",
    href: "https://trpdd.com/medicaid-waiver/",
  },
];

export default function Page() {
  return (
    <GuideShell guide={guide} sources={SOURCES}>
      <Lead>
        Most families pick an in-home care agency on the strength of one
        phone call with one friendly person. Then they find out how the agency
        really works about three weeks later, on the morning nobody shows up.
      </Lead>

      <P>
        You can find most of that out before you agree to anything. It takes a
        short list of questions and the patience to listen to how each one
        gets answered.
      </P>

      <P>
        These are the questions we would ask if it were our own mother, with
        what a good answer and a bad answer tend to sound like. Ask them of
        every agency you call, including us.
      </P>

      <H2>Before you call anyone</H2>

      <P>
        Write down what an ordinary day looks like for your parent, and which
        parts of it have gotten hard. Getting out of bed. The shower. Cooking.
        The laundry. Being alone from breakfast until dark.
      </P>

      <P>
        An agency can only answer you properly if you can tell them what the
        help is for. It also lets you notice which agencies ask about your
        parent, and which ones go straight to telling you about themselves.
      </P>

      <H2>Who hires the caregivers, and who supervises them?</H2>

      <P>
        Not every company that sends someone to the house is the employer of
        that person. Some work more like an employment agency, and the
        caregiver is a contractor. That changes who is responsible when
        something goes wrong, so ask it plainly.
      </P>

      <UL>
        <LI>Are the caregivers your own employees?</LI>
        <LI>Who interviews and hires them, and has that person met them?</LI>
        <LI>How are new caregivers trained before they go into a home?</LI>
        <LI>
          Who checks on the care once it has started, and how often does that
          person come to the house or call?
        </LI>
      </UL>

      <P>
        A good answer has a name in it. &ldquo;I hire them myself, and I will
        come out during the first week to see how it is going.&rdquo; A bad
        answer is a department. &ldquo;Our staffing team handles
        that&rdquo; tells you nothing about who will be standing in your
        mother&rsquo;s bathroom.
      </P>

      <H2>Will it be the same person each time?</H2>

      <P>
        This matters more than almost anything else on the list. Someone who
        needs help bathing does not want to explain themselves to a stranger
        every Tuesday. A regular caregiver also learns what normal looks like
        for your parent, which is the only way anyone notices when something
        is off.
      </P>

      <UL>
        <LI>Will my father have one regular caregiver, or a rotation?</LI>
        <LI>Can he meet her before the first visit?</LI>
        <LI>What happens if the two of them simply do not get along?</LI>
      </UL>

      <P>
        A good answer is honest about the limits. Nobody can promise the same
        person forever, because caregivers get sick and move on like everyone
        else. What you want to hear is that one regular person is the goal,
        that you will be told before a new face arrives, and that asking for
        a change is normal and not an insult. A bad answer is &ldquo;whoever
        is available that day.&rdquo;
      </P>

      <P>
        If a new caregiver does not seem right, it is fair to give it a visit
        or two before you decide. First days are awkward for everybody. After
        that, say so.
      </P>

      <H2>What happens when the caregiver is sick?</H2>

      <P>
        Having cover when a caregiver is out is one of the main reasons to
        use an agency in the first place. If you hire someone on your own,
        finding a replacement is your problem. So find out whether this agency
        really does it.
      </P>

      <UL>
        <LI>If she calls in sick at six in the morning, what happens next?</LI>
        <LI>Who phones me, and how soon?</LI>
        <LI>Will the person covering know anything about my mother?</LI>
        <LI>Has there been a day this year when you could not cover a visit?</LI>
      </UL>

      <P>
        A good answer describes what actually happens. You get a call, you
        are told who is coming instead, and if nobody can come you are told
        that too, early enough to make another plan. Be wary of &ldquo;that
        never happens.&rdquo; It happens to every agency. The ones worth
        trusting can tell you what they did the last time.
      </P>

      <H2>How do changes to the schedule work?</H2>

      <P>
        Whatever you set up in the first week will not be what you need in
        six months. Needs grow. A daughter goes back to work. Someone comes
        home from the hospital weaker than they went in.
      </P>

      <UL>
        <LI>If we need more hours, or different days, who do I call?</LI>
        <LI>How much notice do you need to change a visit?</LI>
        <LI>Is there a minimum length of visit or number of days?</LI>
        <LI>Are we signing up for a fixed term, and how do we stop?</LI>
      </UL>

      <P>
        A good answer is one phone number and a plain explanation. A bad
        answer is a long agreement that nobody will walk you through. Ask for
        the paperwork ahead of time and read it at your own kitchen table,
        not with someone waiting for a signature.
      </P>

      <H2>How do we raise a problem?</H2>

      <P>
        There will be one. A caregiver who runs late, a meal your mother will
        not eat, a personality that grates. None of that means you chose
        badly. What matters is what happens when you say something.
      </P>

      <UL>
        <LI>If something is bothering us, who do we tell?</LI>
        <LI>Will that person call back the same day?</LI>
        <LI>Can my mother raise it herself, or does it have to come from me?</LI>
        <LI>How will you let us know if the caregiver notices a change in her?</LI>
      </UL>

      <P>
        A good answer makes it easy and makes it clear that your parent will
        not be treated differently for speaking up. A bad answer is defensive
        before you have even complained about anything.
      </P>

      <H2>What will the caregiver not do?</H2>

      <P>
        Every agency has limits, and the good ones tell you before you have
        to find out. In-home care of this kind is non-medical. It covers
        things like bathing, dressing, meals, housekeeping, and company.
        Nursing tasks belong to a home health agency, and the two often work
        alongside each other.
      </P>

      <P>
        Ask about anything you are counting on. Lifting. Pets. Cooking for a
        particular diet. Whether caregivers drive clients. Ours do not, and
        we would rather you heard that from us today than discovered it later.
      </P>

      <H2>Ask about screening and insurance</H2>

      <P>
        Ask every agency how caregivers are screened before they are hired,
        and what insurance the agency carries. Ask to see it in writing. A
        company that does these things will not mind the question, and a
        vague answer is an answer.
      </P>

      <P>
        Ask for references too, and call them. Ask a family that has used the
        agency what happened the first time something went wrong.
      </P>

      <H2>Does the agency work with the Elderly and Disabled Waiver?</H2>

      <P>
        In Mississippi, Medicaid&rsquo;s Elderly and Disabled Waiver can pay
        for personal care at home for people who qualify, as an alternative
        to a nursing facility. Do not assume an agency takes part. If your
        parent is on the waiver, or might be, ask before anything else.
      </P>

      <UL>
        <LI>Do you provide care through the Elderly and Disabled Waiver?</LI>
        <LI>Do you serve the county my parent lives in?</LI>
        <LI>Have you worked with the case managers for that county?</LI>
        <LI>If we have not applied yet, can you tell us where to start?</LI>
      </UL>

      <P>
        Everyone on the waiver is assigned a case management team, a
        registered nurse and a social worker, who coordinate the services.
        They are the right people to ask which agencies serve your county.
        Our guide to{" "}
        <A href="/guides/elderly-and-disabled-waiver-north-mississippi">
          applying for the waiver in North Mississippi
        </A>{" "}
        covers who to call.
      </P>

      <Callout title="Listen to how they answer">
        <P>
          You will learn as much from the manner as from the content. Did the
          person ask about your parent before describing their services? Did
          they say &ldquo;I do not know, I will find out&rdquo; at any point?
          Did they tell you one thing they cannot do? An agency that admits a
          limit on the first call is usually the one that will phone you when
          something goes wrong.
        </P>
      </Callout>

      <H2>After the calls</H2>

      <UL>
        <LI>
          Ask each agency to send its information in writing, and compare the
          answers side by side.
        </LI>
        <LI>
          Have your parent in the room when you meet, and watch who the
          agency talks to. It should be them.
        </LI>
        <LI>
          Agree on a time, a few weeks in, to sit down and go over what is
          working and what is not.
        </LI>
        <LI>
          Keep one notebook in the kitchen where the caregiver and the family
          can both leave notes.
        </LI>
      </UL>

      <Callout title="Where we fit">
        <P>
          {site.name} is a small local agency. {site.firstName} hires the
          caregivers herself, and we provide non-medical care through the
          Elderly and Disabled Waiver in {countyCountWord}{" "}
          <A href="/service-area">North Mississippi counties</A>. Call{" "}
          {site.phone} and put every question on this page to us. If we are
          not the right fit, we will say so.
        </P>
      </Callout>

      <NotAdvice>
        This is a list of questions, not a rating of any agency. Whether
        someone qualifies for the Elderly and Disabled Waiver is decided by
        the Mississippi Division of Medicaid, not by a care agency.
      </NotAdvice>
    </GuideShell>
  );
}
