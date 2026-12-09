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
  Step,
  Steps,
  UL,
} from "@/components/guide";
import { guideBySlug } from "@/lib/guides";
import { guideMetadata } from "@/lib/guide-meta";
import { countyCountWord, site } from "@/lib/site";

const guide = guideBySlug("in-home-care-or-a-nursing-home")!;

export const metadata: Metadata = guideMetadata(guide);

const SOURCES = [
  {
    label:
      "National Institute on Aging, residential facilities for older adults and what a nursing home typically provides",
    href: "https://www.nia.nih.gov/health/assisted-living-and-nursing-homes/long-term-care-facilities-assisted-living-nursing-homes",
  },
  {
    label:
      "National Institute on Aging, growing older at home, the kinds of help available, and when staying may stop being safe",
    href: "https://www.nia.nih.gov/health/aging-place/aging-place-growing-older-home",
  },
  {
    label:
      "Mississippi Access to Care Network, programs and services, Elderly and Disabled Waiver summary",
    href: "https://www.mississippiaccesstocare.org/HelpInfo/ProgramsServices",
  },
];

export default function Page() {
  return (
    <GuideShell guide={guide} sources={SOURCES}>
      <Lead>
        Families tend to treat this as one enormous decision, made once,
        usually in a hospital corridor. It is better understood as a smaller
        question you keep asking: can what she needs today be met in this
        house, with the help that is actually available?
      </Lead>

      <P>
        Some weeks the answer is plainly yes. Sometimes it becomes no. Most
        of the hard time is spent in between, and that is where knowing what
        each option really provides is worth something.
      </P>

      <H2>What a nursing home actually provides</H2>

      <P>
        A nursing home is built around medical care and constant presence.
        According to the National Institute on Aging, what one typically
        offers is nursing care, supervision around the clock, three meals a
        day, and help with everyday activities, with rehabilitation such as
        physical, occupational, and speech therapy also available.
      </P>

      <P>
        The phrase to hold on to is around the clock. There is always
        somebody awake in the building. That is the thing a house cannot
        easily match, and it is the real reason people move.
      </P>

      <P>
        What it costs the person is the other half. Their own bed, their own
        kitchen, their own front door, the dog, the neighbor who waves, and
        the right to decide when to get up.
      </P>

      <H2>What care at home actually provides</H2>

      <P>
        In-home care is help with the ordinary business of a day, in the
        place the person already lives. The National Institute on Aging
        describes it as help with everyday activities such as bathing,
        dressing, grooming, using the toilet, eating, and moving around, plus
        household chores, shopping for food, and preparing meals.
      </P>

      <UL>
        <LI>
          <A href="/services/personal-care">Personal care</A>: bathing,
          dressing, getting safely in and out of bed
        </LI>
        <LI>
          <A href="/services/meals-and-homemaking">Meals and homemaking</A>:
          cooking, laundry, a clean kitchen and bathroom
        </LI>
        <LI>
          <A href="/services/companion-care">Companion care</A>: someone in
          the house who notices when something is off
        </LI>
        <LI>
          <A href="/services/respite-for-family">Respite</A>: cover so the
          family member doing most of it can rest
        </LI>
      </UL>

      <P>
        Here is the honest limit. Care at home comes in scheduled hours. When
        the caregiver leaves, the person is on their own or with family until
        the next visit. It is also not medical. Nursing and therapy at home
        come from a different kind of agency, which we explain in{" "}
        <A href="/guides/home-health-vs-in-home-care">
          home health versus in-home care
        </A>
        .
      </P>

      <P>
        So the comparison is not really house against building. It is some
        hours of one person&rsquo;s full attention against every hour of a
        staff&rsquo;s shared attention.
      </P>

      <H2>Signs that home is still workable</H2>

      <UL>
        <LI>
          The trouble is with specific tasks. The bath, the stairs, the
          cooking, the laundry. Tasks can be covered.
        </LI>
        <LI>
          They are safe alone for stretches of the day. They can get to the
          toilet, use the phone, and would know what to do if something went
          wrong.
        </LI>
        <LI>The nights are mostly quiet</LI>
        <LI>
          There is family nearby who can fill some gaps, and who are not
          already worn through
        </LI>
        <LI>
          The house can be made to work. A bed downstairs, a shower chair,
          grab bars, rugs taken up.
        </LI>
        <LI>
          Their medical needs can be handled by visits to the doctor and,
          when ordered, by nurses coming to the house
        </LI>
        <LI>They want to be there, and they will accept help to stay</LI>
      </UL>

      <P>
        If most of that list describes your parent, the gap is probably help
        and not the house. It is worth filling that gap properly before
        concluding that home has failed.
      </P>

      <H2>Signs that it may not be</H2>

      <UL>
        <LI>
          They cannot safely be left alone at all, and there is no way to
          have someone there every hour
        </LI>
        <LI>
          Someone has to be awake with them most nights, and the person doing
          it also has to function the next day
        </LI>
        <LI>
          They leave the house confused, or do not know the house is theirs
        </LI>
        <LI>It now takes two people to move them</LI>
        <LI>
          They need a nurse&rsquo;s skill many times a day, not a few times a
          week
        </LI>
        <LI>
          Falls and hospital stays keep coming even with help in place
        </LI>
        <LI>
          They are frightened when they are alone, and say so, or show it
        </LI>
        <LI>
          The family member holding it together is getting sick themselves
        </LI>
      </UL>

      <P>
        That last one counts as much as any of the others. An arrangement
        that depends on one exhausted daughter is not a stable arrangement,
        however much everyone wants it to be. If that is you, read about{" "}
        <A href="/services/respite-for-family">respite</A> before you decide
        anything else.
      </P>

      <Callout title="Needing nursing home level care does not mean going to one">
        <P>
          This is the part most families in Mississippi have never been told.
          Mississippi Medicaid&rsquo;s Elderly and Disabled Waiver is for
          people who need the same level of care required for admission to a
          nursing facility. Its purpose is to let them receive help in a home
          setting as an alternative to the facility.
        </P>
        <P>
          In other words, a doctor or a hospital social worker saying
          &ldquo;she qualifies for a nursing home&rdquo; can be the start of
          getting care at home paid for, not the end of the conversation.
          Who qualifies, the current limits, and who to call are in{" "}
          <A href="/guides/elderly-and-disabled-waiver-north-mississippi">
            our guide to the waiver
          </A>
          .
        </P>
      </Callout>

      <H2>How to work it through as a family</H2>

      <Steps>
        <Step n={1} title="Write down one real week">
          <P>
            Not what you think happens. What happened. Who came, what they
            did, what went wrong, and what the nights were like. Decisions
            made from memory are made from the worst day or the best one.
          </P>
        </Step>

        <Step n={2} title="Name the hardest hours">
          <P>
            It is very often the same two or three. Getting up and washed.
            The evening meal and bed. Three in the morning. Ask whether help
            aimed at exactly those hours would change the picture.
          </P>
        </Step>

        <Step n={3} title="Ask the doctor a direct question">
          <P>
            &ldquo;What would she need in place to be safe at home, and is
            any of it something only a facility can give?&rdquo; Doctors
            answer that more usefully than &ldquo;what should we do.&rdquo;
          </P>
        </Step>

        <Step n={4} title="Ask the person">
          <P>
            What matters most to them, and what frightens them most. Some
            people fear a nursing home above everything. Some are privately
            more afraid of being alone at night. You will not know until you
            ask.
          </P>
        </Step>

        <Step n={5} title="Set a date to look again">
          <P>
            The National Institute on Aging&rsquo;s advice on staying at home
            is to be realistic and to plan on revisiting the decision as
            needs change. Put a date on the calendar, six or eight weeks out.
            A choice with a review date is far easier for everyone to agree
            to than a permanent one.
          </P>
        </Step>
      </Steps>

      <H2>If it does come to a nursing home</H2>

      <P>
        It is not a failure and it is not abandonment. Some needs are bigger
        than a house and a family, and recognizing that is part of looking
        after someone.
      </P>

      <P>
        Your job changes but does not end. Get to know the staff, speak up
        for what your parent likes and needs, and keep checking in on how they are doing.
      </P>

      <Callout title="Where we fit">
        <P>
          {site.name} provides non-medical care at home in {countyCountWord} North
          Mississippi counties, through the Elderly and Disabled Waiver. We
          are not a nursing home and we are not nurses. If you describe what
          a normal day and night look like, {site.firstName} will tell you
          honestly whether she thinks help at home can cover it. Sometimes
          the honest answer is that it cannot, and she will say so. Call{" "}
          {site.phone}, or see{" "}
          <A href="/service-area">where we go</A>.
        </P>
      </Callout>

      <NotAdvice>
        This is a way of thinking a decision through, not medical advice
        about a particular person. Whether someone is safe at home is a
        question for their doctor, and whether they qualify for the waiver is
        decided by the Mississippi Division of Medicaid, not by a care
        agency.
      </NotAdvice>
    </GuideShell>
  );
}
