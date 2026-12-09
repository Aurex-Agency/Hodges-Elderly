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
import { site } from "@/lib/site";

const guide = guideBySlug(
  "what-to-have-ready-for-the-medicaid-waiver-assessment",
)!;

export const metadata: Metadata = guideMetadata(guide);

const SOURCES = [
  {
    label:
      "Mississippi Access to Care Network, what the centers do, including screening for Medicaid waivers by phone, at a center, or in the home",
    href: "https://www.mississippiaccesstocare.org/",
  },
  {
    label:
      "Mississippi Access to Care Network, programs and services, Elderly and Disabled Waiver summary",
    href: "https://www.mississippiaccesstocare.org/HelpInfo/ProgramsServices",
  },
  {
    label:
      "Mississippi Administrative Code, Title 23, Part 208, Rule 1.6, the Division of Medicaid rule on case management visits and services under this waiver (text as published by the Legal Information Institute at Cornell Law School)",
    href: "https://www.law.cornell.edu/regulations/mississippi/23-Miss-Code-R-SS-208-1-6",
  },
  {
    label:
      "Mississippi Administrative Code, Title 23, Part 208, Rule 1.2, who is eligible for this waiver (text as published by the Legal Information Institute at Cornell Law School)",
    href: "https://www.law.cornell.edu/regulations/mississippi/23-Miss-Code-R-SS-208-1-2",
  },
];

export default function Page() {
  return (
    <GuideShell guide={guide} sources={SOURCES}>
      <Lead>
        The assessment for the Elderly and Disabled Waiver is a conversation,
        usually at the kitchen table. It is also the point where a lot of
        families accidentally talk their own parent out of help, by being
        polite, proud, and optimistic for an hour.
      </Lead>

      <P>
        This guide is about that hour and the days before it. Who qualifies,
        what the limits are, and which office to call are all covered in{" "}
        <A href="/guides/elderly-and-disabled-waiver-north-mississippi">
          our guide to applying for the waiver
        </A>
        , so they are not repeated here.
      </P>

      <H2>There are two conversations, not one</H2>

      <P>
        The first is a screening. Mississippi Access to Care centers screen
        people for Medicaid waivers, and they do it over the telephone, at a
        center, or in the person&rsquo;s home. It is a first look at whether
        the waiver is worth pursuing at all.
      </P>

      <P>
        The second is the assessment itself. Under the state&rsquo;s rules it
        is done face to face with the person applying, by a case management
        team made up of a registered nurse and a social worker, using the
        state&rsquo;s long-term services and supports assessment. That
        assessment is what decides whether the person needs the level of care
        a nursing facility provides, which is the test the waiver turns on.
      </P>

      <P>
        Everything below helps with both, but it matters most for the second.
      </P>

      <H2>What to have on the table</H2>

      <P>
        Ask whoever schedules the visit exactly what they want to see, and
        write it down. Beyond that, this is what is generally worth pulling
        together the night before, so nobody is hunting through drawers while
        the nurse waits.
      </P>

      <UL>
        <LI>
          The person&rsquo;s Medicaid card or number if they have one, their
          Social Security number, and a photo ID
        </LI>
        <LI>
          Every medication in the house, in its bottle, including the ones
          bought off the shelf. Bottles are better than a list, because the
          dose and the prescriber are printed on them.
        </LI>
        <LI>
          The names and phone numbers of their doctors, and what each one
          treats
        </LI>
        <LI>
          A plain list of diagnoses, written the way the doctor says them
        </LI>
        <LI>
          Dates of any hospital stays, emergency room visits, or falls in the
          last year, as near as you can get them
        </LI>
        <LI>
          Any equipment in use: a walker, a wheelchair, a shower chair, a
          raised toilet seat, oxygen, a bedside commode
        </LI>
        <LI>
          Papers showing who is allowed to act for them, such as a power of
          attorney, if one exists
        </LI>
        <LI>
          A written account of who helps now, with what, and on which days
        </LI>
      </UL>

      <P>
        Bank statements and income paperwork belong to the financial side of
        Medicaid, which is a separate process run by the Division of Medicaid.
        Keep them in a different folder so the two do not get tangled.
      </P>

      <H2>Describe an ordinary day, not a good one</H2>

      <P>
        This is where assessments go wrong. A visitor is coming, so your
        father gets up early, puts on a clean shirt, and answers every
        question with &ldquo;I manage.&rdquo; You nod along because
        correcting him in front of a stranger feels unkind. The result is a
        record of the best hour of his month.
      </P>

      <P>
        The fix is to do the thinking before anyone arrives. For three
        ordinary days, keep a note on the counter and write down what
        actually happened. Then walk through a day from waking to waking.
      </P>

      <UL>
        <LI>
          Getting out of bed and onto their feet. Alone, with a hand, or not
          without someone lifting?
        </LI>
        <LI>
          Getting to the toilet in time, by day and at night. Any accidents,
          and how often?
        </LI>
        <LI>
          Bathing. When was the last full bath or shower, and who was in the
          room?
        </LI>
        <LI>Dressing, including buttons, shoes, and socks</LI>
        <LI>
          Eating. Who cooks, who shops, and what gets eaten when nobody
          comes?
        </LI>
        <LI>
          Medication. Who fills the organizer, and what do the leftover pills
          say about how it is going?
        </LI>
        <LI>
          Moving around the house. What do they hold on to, and where have
          they fallen?
        </LI>
        <LI>
          Memory and judgment. The stove left on, the door left open, the
          same question four times in an hour.
        </LI>
        <LI>The night. Who gets up, how many times, and for what?</LI>
      </UL>

      <P>
        For each one, say how often and what happens when no one is there.
        &ldquo;She can bathe herself&rdquo; and &ldquo;she has not had a bath
        in nine days because she is afraid of the tub&rdquo; describe the same
        woman. Only the second is useful.
      </P>

      <P>
        Say the good days and the bad days both. If your mother can walk to
        the mailbox on a clear morning but needs an arm to reach the bathroom
        most nights, both of those are true and both belong in the record.
      </P>

      <Callout title="Things families leave out, and should not">
        <P>
          Incontinence. Falls nobody was told about. The night-time calls.
          Help that is so routine you have stopped counting it, like your
          sister coming over every morning to get her dressed. And anything
          that has quietly stopped happening. A task a person no longer
          attempts is not a task they do without help.
        </P>
      </Callout>

      <H2>When they say they are fine</H2>

      <P>
        They will. Most people present their best self to a nurse, and that
        is dignity, not dishonesty. Do not argue with them across the table.
      </P>

      <UL>
        <LI>
          Tell them beforehand, kindly, that you are going to describe what
          you see, and that the point is to keep them at home.
        </LI>
        <LI>
          In the room, ask permission out loud. &ldquo;Mama, can I add what I
          have noticed?&rdquo; lands very differently from &ldquo;That is not
          true.&rdquo;
        </LI>
        <LI>
          Hand over your three days of notes. Written facts are easier for
          everyone than a disagreement.
        </LI>
        <LI>
          If something is too private to say in front of them, ask the nurse
          or the social worker for a minute at the door or a phone call
          afterward.
        </LI>
      </UL>

      <H2>Who should be in the room</H2>

      <UL>
        <LI>
          The person themselves. The assessment is of them and it is done
          with them, not about them from the next room.
        </LI>
        <LI>
          Whoever does the most hands-on helping. Not the relative with the
          most opinions, the one who knows what Tuesday night was like.
        </LI>
        <LI>Anyone with legal authority to make decisions for them</LI>
        <LI>
          Nobody else. Six relatives in a living room turns an assessment
          into a family meeting, and the person being assessed goes quiet.
        </LI>
      </UL>

      <P>
        Turn the television off. Make sure glasses are on and hearing aids
        are in and working. If you get a say in when the visit happens, pick an
        ordinary part of the day and not the one hour when they are at their
        sharpest.
      </P>

      <H2>What happens afterward</H2>

      <Steps>
        <Step n={1} title="A decision on level of care">
          <P>
            The assessment is used to decide whether the person needs the
            level of care a nursing facility provides. Financial eligibility
            is decided separately by the Division of Medicaid, and both have
            to come through.
          </P>
        </Step>

        <Step n={2} title="A plan of services">
          <P>
            If the person is enrolled, the case management team is
            responsible for a written plan of services and supports. Personal
            care hours are approved by the Division of Medicaid based on the
            needs the assessment found. That is the practical reason to be
            accurate. Help that was never mentioned cannot be planned for.
          </P>
        </Step>

        <Step n={3} title="Choosing who provides the care">
          <P>
            Services are delivered by approved providers. Ask the case
            manager what the choices are in your county.
          </P>
        </Step>

        <Step n={4} title="Regular contact, and another assessment later">
          <P>
            The rules call for the team to make contact every month, to visit
            face to face every quarter to review the plan, and to assess
            again at recertification. So keep the notes going. If something
            changes between visits, such as a fall, a hospital stay, or a
            family helper who can no longer do it, call the case manager then
            and do not wait for the next visit.
          </P>
        </Step>
      </Steps>

      <P>
        If the answer is no, or the plan is thinner than what the house
        needs, ask the case manager to explain what the decision rested on
        and what your options are for having it looked at again. Ask for it
        in writing.
      </P>

      <Callout title="Where we fit">
        <P>
          {site.name} provides{" "}
          <A href="/services/personal-care">personal care</A> and other
          non-medical help at home through this waiver. We do not carry out
          the assessment and we have no say in its result. What{" "}
          {site.firstName} can do is talk through what an ordinary day looks
          like in your house before the visit, so you walk in knowing what
          you want to say. Call {site.phone}.
        </P>
      </Callout>

      <NotAdvice>
        This is general preparation, not a description of your
        parent&rsquo;s case. The Mississippi Division of Medicaid and the
        case management team decide what is required, who qualifies, and what
        the plan includes. Always describe the person&rsquo;s needs
        truthfully. The aim is an accurate picture, not a worse one.
      </NotAdvice>
    </GuideShell>
  );
}
