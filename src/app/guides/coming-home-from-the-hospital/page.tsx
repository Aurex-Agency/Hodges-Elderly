import type { Metadata } from "next";
import {
  A,
  Callout,
  GuideShell,
  H2,
  H3,
  LI,
  Lead,
  NotAdvice,
  P,
  UL,
} from "@/components/guide";
import { guideBySlug } from "@/lib/guides";
import { guideMetadata } from "@/lib/guide-meta";
import { site } from "@/lib/site";

const guide = guideBySlug("coming-home-from-the-hospital")!;

export const metadata: Metadata = guideMetadata(guide);

const SOURCES = [
  {
    label:
      "Family Caregiver Alliance, hospital discharge planning guide for families and caregivers",
    href: "https://www.caregiver.org/resource/hospital-discharge-planning-guide-families-and-caregivers/",
  },
  {
    label: "National Institute on Aging, preventing falls at home, room by room",
    href: "https://www.nia.nih.gov/health/falls-and-falls-prevention/preventing-falls-home-room-room",
  },
  {
    label:
      "National Institute on Aging, falls and fractures in older adults, causes and prevention",
    href: "https://www.nia.nih.gov/health/falls-and-falls-prevention/falls-and-fractures-older-adults-causes-and-prevention",
  },
];

export default function Page() {
  return (
    <GuideShell guide={guide} sources={SOURCES}>
      <Lead>
        The hospital tells you she is going home tomorrow, and it sounds like
        good news. Then you realize that nobody has told you what happens at
        the house once she gets there.
      </Lead>

      <P>
        When the first week at home goes wrong, the causes are usually
        ordinary ones. Nobody was sure which pills had changed,
        there was no food in the house, or she tried to reach the bathroom
        alone at three in the morning.
      </P>

      <P>
        Good planning before discharge lowers the chance of ending up back in
        the hospital. Here is what to sort out, in order.
      </P>

      <H2>Before they leave: questions to ask</H2>

      <P>
        Ask who is handling the discharge plan. It may be a discharge
        planner, a social worker, or a nurse. Find that person, sit down,
        and write the answers on paper. You will not remember them
        otherwise.
      </P>

      <H3>About the condition</H3>

      <UL>
        <LI>What exactly was wrong, and what should we expect over the next few weeks?</LI>
        <LI>What can she do on her own, and what should she not attempt yet?</LI>
        <LI>Is there anything she should not eat or drink?</LI>
      </UL>

      <H3>About the medication</H3>

      <UL>
        <LI>Which medicines are new, and what is each one for?</LI>
        <LI>Which of the old ones have stopped, and which have changed dose?</LI>
        <LI>How long does she take each one, and do any of them clash?</LI>
      </UL>

      <H3>About help and equipment</H3>

      <UL>
        <LI>
          Will a nurse or therapist be visiting the house, and who arranges
          that?
        </LI>
        <LI>
          Does she need equipment, such as a walker, a shower chair, a
          bedside commode, or a hospital bed? Where does it come from, and
          will it be there before she is?
        </LI>
        <LI>
          Which follow-up appointments are needed, and who is booking them?
        </LI>
      </UL>

      <H3>About what to watch for</H3>

      <UL>
        <LI>Which symptoms should we report, and how quickly?</LI>
        <LI>
          Who do we call with questions, and is there a number that is
          answered at night and on weekends?
        </LI>
      </UL>

      <Callout title="Say what you cannot do">
        <P>
          The discharge staff are supposed to ask about your ability to
          provide care. If they do not ask, tell them anyway. If you work
          days, have a bad back, live an hour away, or cannot lift her, say
          it plainly before she leaves. A discharge plan built on help that
          does not exist will fail. You are not letting her down by saying
          so. It is what the staff need to know to plan properly.
        </P>
      </Callout>

      <H2>Getting the house ready</H2>

      <P>
        Do this the day before, not the afternoon she arrives. Someone who
        has spent a week in a hospital bed comes home weaker and less steady
        than when she left.
      </P>

      <UL>
        <LI>
          Decide where she will sleep. If the bedroom is upstairs or far from
          the bathroom, consider setting up a bed closer for now.
        </LI>
        <LI>
          Clear the path between the bed, the bathroom, and her chair. Take
          up throw rugs, and move cords and low tables.
        </LI>
        <LI>
          Put night lights along that path, and a lamp she can reach from
          the bed.
        </LI>
        <LI>Put non-skid mats in the tub and on the bathroom floor.</LI>
        <LI>
          Pick a chair she can get out of easily. A firm seat with arms is
          better than the deep sofa.
        </LI>
        <LI>
          Put a charged phone, her glasses, water, and tissues within reach
          of the bed and the chair.
        </LI>
        <LI>
          Have any equipment delivered, assembled, and tried before she is
          home.
        </LI>
      </UL>

      <P>
        Our guide to{" "}
        <A href="/guides/making-a-home-safer-after-a-fall">
          making a home safer after a fall
        </A>{" "}
        goes through the house room by room.
      </P>

      <H2>Food</H2>

      <P>
        Families often forget this, and it matters on the first evening.
        Clear the old food out of the refrigerator and stock it before
        she is home. Buy things that are easy to eat and need no cooking from
        her, such as soup, eggs, fruit, bread, and whatever she actually
        likes.
      </P>

      <P>
        Ask before discharge whether there are diet instructions, such as
        low salt or limits on fluids, and get them in writing. Appetite is
        often poor at first, so small meals offered often work better than a
        full plate. Keep a drink within reach of wherever she is sitting.
      </P>

      <H2>The first nights</H2>

      <P>
        If there is any way to manage it, somebody should stay in the house
        for the first few nights. She is at her weakest then, the
        medications are new, and the trip to the bathroom in the dark is the
        riskiest part of the day.
      </P>

      <UL>
        <LI>
          Agree that she calls for help before getting up at night, and give
          her a way to do it. A bell works, and so does a phone.
        </LI>
        <LI>
          Have her sit on the edge of the bed for a moment before standing.
          Getting up too quickly can make blood pressure drop.
        </LI>
        <LI>Shoes or non-skid slippers on before she stands. No socks alone.</LI>
        <LI>Leave the bathroom light on all night.</LI>
      </UL>

      <P>
        If you are the only one available, plan now for who relieves you.
        The first week is tiring for the family as well as for the patient.
      </P>

      <H2>The medication list</H2>

      <P>
        Medications often change during a hospital stay. Some are added,
        some are stopped, and some change dose, while the old bottles are
        still sitting in the kitchen cabinet.
      </P>

      <UL>
        <LI>
          Ask for one written list at discharge showing every medicine, the
          dose, and the time of day.
        </LI>
        <LI>
          Compare it with the bottles at home. Ask the pharmacist to help if
          anything does not match.
        </LI>
        <LI>
          Take the stopped medicines out of the cabinet, so nobody takes
          them by habit.
        </LI>
        <LI>
          Have a family member or the pharmacy fill the pill organizer for
          the week.
        </LI>
        <LI>
          Keep a copy of the list on the refrigerator and another in your
          wallet for appointments.
        </LI>
      </UL>

      <P>
        Our caregivers can remind someone that it is time to take their
        medication. They do not set up, measure, or give medication. That
        stays with the family, the pharmacist, and the nurse.
      </P>

      <H2>When to call the doctor</H2>

      <P>
        The hospital should give you a list of warning signs specific to her
        condition. Ask for it if you do not have it, and put it by the phone.
        In general, call the number you were given if you see:
      </P>

      <UL>
        <LI>A fever, or the symptoms that put her in the hospital coming back</LI>
        <LI>New or worsening pain, swelling, or redness</LI>
        <LI>New confusion, or unusual sleepiness</LI>
        <LI>Not eating or drinking, or not keeping anything down</LI>
        <LI>Dizziness on standing, or any fall, even one without an injury</LI>
        <LI>Any doubt about which medication to give or how much</LI>
      </UL>

      <P>
        Call 911 for chest pain, trouble breathing, sudden weakness or
        slurred speech, or a fall with a blow to the head. Do not wait to
        see if it passes.
      </P>

      <H2>Where non-medical help fits</H2>

      <P>
        After a hospital stay the doctor may order home health visits. That
        means a nurse to check a wound or manage medication, or a therapist
        to work on walking and strength. Those visits are medical, they are
        short, and they are often only a few times a week.
      </P>

      <P>
        Non-medical care at home covers the hours in between. A caregiver
        helps with bathing and dressing, cooks, does the laundry, gives
        medication reminders, and is there as company and a steady arm on the
        way to the bathroom. The two kinds of help often run side by side,
        and each does a different job.
      </P>

      <P>
        Getting her home from the hospital, and getting her to follow-up
        appointments, stays with the family. Work out now who is taking her
        to each one. What a caregiver can do is have her washed, dressed,
        fed, and ready at the door when you arrive.
      </P>

      <Callout title="Where we fit">
        <P>
          {site.name} provides non-medical in-home care through
          Mississippi Medicaid&rsquo;s Elderly and Disabled Waiver, including{" "}
          <A href="/services/personal-care">personal care</A>,{" "}
          <A href="/services/meals-and-homemaking">meals and homemaking</A>,
          and <A href="/services/respite-for-family">in-home respite</A> for
          the family member doing the nights. If a discharge is coming and
          you are not sure how the days at home will work, call {site.phone}{" "}
          and talk it through with {site.firstName}. If your parent is not on
          the waiver yet, she can tell you{" "}
          <A href="/guides/elderly-and-disabled-waiver-north-mississippi">
            how to start
          </A>
          .
        </P>
      </Callout>

      <NotAdvice>
        This is general information for families, not medical advice.
        Discharge instructions from the hospital and your parent&rsquo;s
        doctor always come first. If something in this guide conflicts with
        what they told you, follow them.
      </NotAdvice>
    </GuideShell>
  );
}
