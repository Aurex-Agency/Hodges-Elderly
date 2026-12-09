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
import { site } from "@/lib/site";

const guide = guideBySlug("caregiver-burnout-and-when-to-get-respite")!;

export const metadata: Metadata = guideMetadata(guide);

const SOURCES = [
  {
    label:
      "National Institute on Aging, taking care of yourself as a caregiver, including the signs of caregiver stress",
    href: "https://www.nia.nih.gov/health/caregiving/taking-care-yourself-tips-caregivers",
  },
  {
    label:
      "National Institute on Aging, what respite care is, where it happens, and how long it can last",
    href: "https://www.nia.nih.gov/health/caregiving/what-respite-care",
  },
];

export default function Page() {
  return (
    <GuideShell guide={guide} sources={SOURCES}>
      <Lead>
        Burnout rarely looks like a collapse. It looks like snapping at
        someone you love over a spilled glass, canceling your own checkup for
        the third time, and not being able to remember your last full
        night&rsquo;s sleep.
      </Lead>

      <P>
        If you are the daughter, son, husband, or wife who became the
        caregiver, you probably did not decide to. It started with a few
        errands and a pill organizer, and somewhere along the way it became
        every day. Nobody marked the point where it turned into more than one
        person can carry.
      </P>

      <P>
        This guide is about spotting that point early, and about the plainest
        fix there is, which is a few regular hours when somebody else is in
        the house.
      </P>

      <H2>What it looks like before it is obvious</H2>

      <P>
        The National Institute on Aging publishes a list of the signs of
        caregiver stress. Read it slowly and count honestly.
      </P>

      <UL>
        <LI>Feeling exhausted, overwhelmed, or anxious most of the time</LI>
        <LI>Getting angry or impatient far more easily than you used to</LI>
        <LI>Feeling lonely, or cut off from the people you used to see</LI>
        <LI>Trouble sleeping, or simply not getting enough sleep</LI>
        <LI>
          Feeling sad or hopeless, or losing interest in things you used to
          enjoy
        </LI>
        <LI>Frequent headaches, aches, or other physical problems</LI>
        <LI>No time to exercise or to cook a decent meal for yourself</LI>
        <LI>
          Skipping your own showers, tooth brushing, and other basic care
        </LI>
        <LI>
          Leaning on alcohol or on medication, including prescriptions, to get
          through
        </LI>
      </UL>

      <P>
        Most caregivers recognize the first three and wave them off as part of
        the job. The ones further down the list are the ones to take
        seriously, because they mean you have started paying for the care out
        of your own health.
      </P>

      <Callout title="Two questions worth answering honestly">
        <P>
          When did you last see your own doctor? And if you came down with the
          flu tomorrow, who would take over? If the answers are &ldquo;I
          cannot remember&rdquo; and &ldquo;nobody&rdquo;, the arrangement at
          home is resting on one person with no backup. That is the thing to
          fix, and it can be fixed.
        </P>
      </Callout>

      <H2>Why it matters for the person you are caring for</H2>

      <P>
        Caregivers tend to treat their own exhaustion as their own business, as
        though it only affects them. It does not.
      </P>

      <P>
        The National Institute on Aging notes that caregivers are less likely
        than other people to get their own checkups, and that they run a
        higher risk of sleep problems, health problems, and long-term
        conditions such as high blood pressure. A caregiver who ends up in
        the hospital cannot care for anyone.
      </P>

      <P>
        Long before that, tiredness shows up in the care itself. You are
        shorter with her. You rush the bath because you have nothing left.
        You stop noticing small changes because you are just getting through
        the day. Your mother notices all of it, and she usually blames
        herself.
      </P>

      <P>
        When a family caregiver finally gives out, the plan for staying at
        home often gives out too. Looking after yourself is part of looking
        after her. It is not time taken away from her.
      </P>

      <H2>What in-home respite actually is</H2>

      <P>
        Respite care is short-term relief for the main caregiver. It can last
        anywhere from a few hours to several weeks, and it can happen at
        home, at an adult day center, or in a care facility.
      </P>

      <P>
        In-home respite is the at-home kind. A caregiver comes to the house
        and takes over what you would be doing during those hours. That
        means help with washing and dressing, meals, medication reminders,
        company, and a steady pair of eyes. Your parent stays in their own
        chair, with their own television and their own routine. You leave, or
        you go and lie down in the back bedroom with the door shut.
      </P>

      <P>
        It is non-medical care. It does not replace a nurse, and it is not a
        move toward a facility. Its purpose is to keep the arrangement at
        home going.
      </P>

      <H2>How families use a few regular hours</H2>

      <P>
        The families who get the most from respite do not save it for
        emergencies. They put the same hours on the calendar every week and
        treat them as fixed.
      </P>

      <UL>
        <LI>
          Two mornings a week, so you can keep your job, or keep enough of it
        </LI>
        <LI>
          One afternoon that is yours, for your own doctor, the grocery store
          without hurrying, or nothing at all
        </LI>
        <LI>Sunday morning, so you can go back to church</LI>
        <LI>
          A night now and then, so you can sleep straight through without
          listening for the bathroom door
        </LI>
        <LI>
          Longer cover when you need to travel, have a procedure of your own,
          or attend a funeral
        </LI>
      </UL>

      <P>
        Regular hours matter more than long ones. A break you can count on
        every Tuesday lets you hold on through a hard Monday. It also lets
        your parent get to know one familiar face rather than meeting a
        stranger in the first hour of a crisis.
      </P>

      <H2>How it is paid for</H2>

      <P>
        In-home respite is one of the services covered under Mississippi
        Medicaid&rsquo;s Elderly and Disabled Waiver, alongside personal
        care. If your parent is on the waiver, or might qualify, ask the case
        management team to consider respite when they build the plan of care.
        They decide the mix and amount of services, so tell them plainly how
        many hours a day you are covering and what it is costing you.
      </P>

      <P>
        If you have not started that process, our guide to{" "}
        <A href="/guides/elderly-and-disabled-waiver-north-mississippi">
          applying for the Elderly and Disabled Waiver in North Mississippi
        </A>{" "}
        explains who qualifies and which office to call for your county.
      </P>

      <H2>How to ask for it without guilt</H2>

      <P>
        The guilt is real and nearly universal. Many caregivers say afterward
        that they did too much alone and wish they had asked sooner. A few
        things make asking easier.
      </P>

      <UL>
        <LI>
          Ask for something small first. One afternoon is an easier request
          to make, and an easier one for your parent to accept, than
          &ldquo;I need help&rdquo;.
        </LI>
        <LI>
          Keep a written list of what needs doing, and let people pick from
          it. When a sister or a neighbor offers, practice saying
          &ldquo;Thanks for asking. Here is what you can do.&rdquo;
        </LI>
        <LI>
          Send a text if saying it out loud is too hard. A request in writing
          is still a request.
        </LI>
        <LI>
          Tell your own doctor that you are a caregiver. It changes the
          conversation, and doctors often know what local support exists.
        </LI>
        <LI>
          Present it to your parent as help for you, because it is. &ldquo;I
          need Tuesdays to keep my job&rdquo; lands better than &ldquo;you
          need someone to watch you&rdquo;.
        </LI>
        <LI>
          Expect a rough first visit or two. Most people settle once the same
          caregiver has come a few times and knows how they take their
          coffee.
        </LI>
      </UL>

      <P>
        Some people will say no when you ask. Try not to take it personally,
        and ask the next person. If you are a brother or sister reading this
        from a distance, the most useful thing you can do is offer a specific
        day, and offer again if the first answer is &ldquo;we are
        fine&rdquo;.
      </P>

      <Callout title="Where we fit">
        <P>
          {site.name} provides{" "}
          <A href="/services/respite-for-family">in-home respite</A> through
          the Elderly and Disabled Waiver. You do not have to be at the end of
          your rope to call. Ring {site.phone} and tell {site.firstName} what
          your week looks like. She will tell you honestly whether a few
          regular hours would help, and what to ask your case manager for.
        </P>
      </Callout>

      <NotAdvice>
        This guide is general information, not medical advice. If you feel
        hopeless, are relying on alcohol or medication to cope, or are afraid
        you might hurt yourself or the person you care for, talk to your
        doctor today. In an emergency, call 911.
      </NotAdvice>
    </GuideShell>
  );
}
