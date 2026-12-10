import type { Metadata } from "next";
import {
  A,
  Callout,
  GuideShell,
  H2,
  KeyNumber,
  KeyNumbers,
  LI,
  Lead,
  NotAdvice,
  P,
  UL,
} from "@/components/guide";
import { guideBySlug } from "@/lib/guides";
import { guideMetadata } from "@/lib/guide-meta";
import { site } from "@/lib/site";

const guide = guideBySlug(
  "caring-for-an-adult-with-a-physical-disability-at-home",
)!;

export const metadata: Metadata = guideMetadata(guide);

const SOURCES = [
  {
    label:
      "Mississippi Access to Care Network, programs and services (Elderly and Disabled Waiver and Independent Living Waiver)",
    href: "https://www.mississippiaccesstocare.org/HelpInfo/ProgramsServices",
  },
  {
    label:
      "Mississippi Administrative Code, Title 23, Part 208, Rule 1.2, who is eligible for the Elderly and Disabled Waiver",
    href: "https://www.law.cornell.edu/regulations/mississippi/23-Miss-Code-R-SS-208-1-2",
  },
  {
    label:
      "Three Rivers Planning and Development District, Medicaid Waiver case management",
    href: "https://trpdd.com/medicaid-waiver/",
  },
  {
    label:
      "National Institute on Aging, Aging in Place: Growing Older at Home (going through a house room by room)",
    href: "https://www.nia.nih.gov/health/aging-place/aging-place-growing-older-home",
  },
  {
    label:
      "Family Caregiver Alliance, Taking Care of YOU: Self-Care for Family Caregivers",
    href: "https://www.caregiver.org/resource/taking-care-you-self-care-family-caregivers/",
  },
];

export default function Page() {
  return (
    <GuideShell guide={guide} sources={SOURCES}>
      <Lead>
        Most of what is written about care at home assumes the person is
        eighty. If the person you look after is forty-five, or twenty-six,
        and it is their body that needs the help, very little of it sounds
        like your house.
      </Lead>

      <P>
        Maybe it was a wreck, a stroke, a spinal cord injury, or a condition
        like multiple sclerosis that has moved slowly for years. Maybe it is
        your husband, your grown son, or your sister. The daily work is
        similar whatever the cause, and so is the thing families get wrong
        most often, which is forgetting who is in charge.
      </P>

      <P>
        Here is what help at home looks like for an adult with a physical
        disability, how to set the house up, and how Mississippi Medicaid can
        pay for it at any age from 21.
      </P>

      <H2>What daily help looks like</H2>

      <P>
        Non-medical care at home is help with the ordinary tasks a body will
        no longer do alone. For most people that means some mix of these:
      </P>

      <UL>
        <LI>
          Getting up. Out of bed, into a chair or wheelchair, and settled for
          the day
        </LI>
        <LI>Bathing, showering, or washing at the sink</LI>
        <LI>Dressing, grooming, shaving, and hair</LI>
        <LI>Toileting, handled privately and without fuss</LI>
        <LI>
          Meals. Cooking, setting things within reach, and help eating where
          that is needed
        </LI>
        <LI>Laundry, dishes, changing the bed, and keeping the house in order</LI>
        <LI>Medication reminders</LI>
        <LI>Getting back into bed safely at night</LI>
      </UL>

      <P>
        That is what{" "}
        <A href="/services/personal-care">personal care</A> and{" "}
        <A href="/services/meals-and-homemaking">meals and homemaking</A>{" "}
        mean in practice. For a lot of younger adults the need is narrow and
        exact. An hour in the morning to get washed, dressed, and into the
        chair, and an hour at night to reverse it. In between, they run their
        own day.
      </P>

      <P>
        It is worth knowing the limits as well. A caregiver of this kind does
        not do medical or nursing tasks. Those come from a home health
        agency, and the two often work in the same house. Our caregivers also do not drive clients. What they can do
        is have someone washed, dressed, fed, and ready at the door when
        whoever is taking them arrives.
      </P>

      <H2>Setting the house up</H2>

      <P>
        Go through the house one room at a time and follow the route of an
        ordinary day. Bed to bathroom. Bathroom to kitchen. Kitchen to the
        front door. Fix whatever is dangerous first, then work on what is
        merely annoying.
      </P>

      <UL>
        <LI>
          The way in. Can they get from the car to the inside of the house
          without being carried? One step at the door can decide whether
          someone leaves the house at all.
        </LI>
        <LI>
          Clear paths. Throw rugs, cords, and the small table in the hall all
          go. A wheelchair or walker needs room to turn, not only to pass.
        </LI>
        <LI>
          The bathroom. This is usually the hardest room in the house.
          Somewhere solid to hold, somewhere to sit while washing, a floor
          that is not slick, and a shower sprayer they can reach.
        </LI>
        <LI>
          The bed. The right height makes getting in and out far easier for
          them and for whoever is helping. Leave space on the side they
          transfer from.
        </LI>
        <LI>
          Reach. Move the plates, the coffee, the phone charger, and the
          clothes they wear most to where they can get them without asking.
        </LI>
        <LI>
          Light. Switches they can reach from the bed and the chair, and a
          lit path to the bathroom at night.
        </LI>
        <LI>
          A way to call for help. A phone within reach in every room they
          spend time in, including the bathroom.
        </LI>
      </UL>

      <P>
        Ask the person&rsquo;s doctor about a home visit from an occupational
        therapist. Their job is to watch how someone actually moves through
        their own house and say what equipment and changes would help. It is
        far better to get that advice before you spend money on a ramp or a
        lift than after.
      </P>

      <P>
        Then go around again in six months. Needs change, and a setup that
        worked in the spring may not by the fall.
      </P>

      <H2>Keeping them in charge of their own day</H2>

      <P>
        A physical disability changes what a person can do with their hands
        and legs. It does not change who decides. An adult who needs help
        getting dressed is still the one who picks the shirt.
      </P>

      <P>
        This is where care for a younger adult differs most from the
        pictures in the brochures, and where well-meaning families and
        caregivers do the most damage. Help that takes over is exhausting to
        receive.
      </P>

      <UL>
        <LI>
          They set the schedule. When to get up, when to shower, when to eat.
          Care is arranged around their work, their church, their friends,
          and their ball game, not the other way around.
        </LI>
        <LI>
          They give the instructions. How they like to be moved, which side
          is the strong side, what hurts. They have done this transfer a
          thousand times and know it better than anyone.
        </LI>
        <LI>
          Talk to them, not about them. Questions go to the person, not over
          their head to a parent or spouse.
        </LI>
        <LI>
          Let them do what they can, even when it is slower. Buttoning a
          shirt in four minutes is still buttoning your own shirt.
        </LI>
        <LI>
          Ask before moving anything. The chair, the cushion, the things on
          the tray. Where those sit is how they stay independent.
        </LI>
        <LI>
          Knock. It is their bedroom, and their house.
        </LI>
        <LI>
          They choose who helps. If a caregiver is not a good match, that is
          their call to make.
        </LI>
      </UL>

      <P>
        When you talk to an agency, the person receiving the care should be
        the one in the conversation. Our guide on{" "}
        <A href="/guides/how-to-choose-an-in-home-care-agency">
          what to ask an in-home care agency
        </A>{" "}
        has the questions.
      </P>

      <H2>Looking after the one who has been doing it all</H2>

      <P>
        If you are the wife, the mother, or the brother who does the lifting
        every morning and every night, you already know this is not a job
        with days off. You may have been doing it for years, and you may be
        expecting to do it for decades.
      </P>

      <P>
        That is the difference from caring for an elderly parent. The
        arrangement has to last, which means it has to be one your own back
        and your own health can survive.
      </P>

      <UL>
        <LI>
          Know your warning signs. Being short-tempered, sleeping badly, and
          forgetting things are the early ones. Notice them and act on them.
        </LI>
        <LI>
          Ask before you are worn out. People around you often want to help
          and do not know how. Tell them a specific thing, on a specific day.
        </LI>
        <LI>
          Have someone show you how to lift and transfer safely. A caregiver
          with a bad back cannot care for anyone.
        </LI>
        <LI>
          Keep your own doctor&rsquo;s appointments. They are the easiest
          thing to let slide.
        </LI>
        <LI>
          Take time off without feeling guilty about it.{" "}
          <A href="/services/respite-for-family">In-home respite</A> means a
          caregiver comes to the house so you can work, sleep, or leave town,
          and the routine at home carries on.
        </LI>
      </UL>

      <P>
        There is a second reason to share the work. Many adults would rather
        not have their mother or their wife do every part of their personal
        care. Bringing in a caregiver for the bath can give both of you part
        of your old relationship back.
      </P>

      <H2>The waiver is not only for older people</H2>

      <P>
        Families of younger adults often assume that Medicaid help at home is
        for the elderly. The name of Mississippi&rsquo;s program says
        otherwise. It is the Elderly and Disabled Waiver, and the age rule is
        21, not 65.
      </P>

      <KeyNumbers>
        <KeyNumber value="21+" label="Minimum age" note="Not 65" />
        <KeyNumber
          value="2"
          label="People on the case team"
          note="A registered nurse and a social worker"
        />
        <KeyNumber
          value="Statewide"
          label="Where it runs"
          note="It is a statewide program"
        />
      </KeyNumbers>

      <P>
        To qualify, a person has to be at least 21, be eligible for Medicaid,
        and need the level of care a nursing facility provides, which is
        decided by an assessment. The point of the program is to provide that
        care at home instead. Services under it include personal care,
        in-home respite, home delivered meals, adult day services, and case
        management.
      </P>

      <P>
        It is not the only route. Mississippi also has an Independent Living
        Waiver for people with severe orthopedic or neurological impairments,
        run with the state&rsquo;s rehabilitation agency, and it starts at
        16. Which one fits depends on the person.
      </P>

      <Callout title="One phone call to start">
        <P>
          Mississippi Access to Care is the statewide help line for these
          programs. Call{" "}
          <strong className="font-bold text-ink">1-844-822-4622</strong>,
          describe the situation, and ask which waiver fits. Our guide to{" "}
          <A href="/guides/elderly-and-disabled-waiver-north-mississippi">
            applying for the Elderly and Disabled Waiver
          </A>{" "}
          covers the local offices for our counties and what to have ready.
        </P>
      </Callout>

      <Callout title="Where we fit">
        <P>
          {site.name} provides non-medical care at home for adults with
          disabilities as well as older adults, through the Elderly and
          Disabled Waiver. If you are working out what help would look like
          in your house, call {site.phone}. {site.firstName} will want to
          hear it from the person who would be receiving the care, and she
          will tell you honestly whether we are the right fit.
        </P>
      </Callout>

      <NotAdvice>
        This is general information, not medical advice. Equipment, lifting
        technique, and changes to a home should be guided by the
        person&rsquo;s own doctor and care team. Eligibility for any waiver
        is decided by the Mississippi Division of Medicaid, not by a care
        agency.
      </NotAdvice>
    </GuideShell>
  );
}
