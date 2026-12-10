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

const guide = guideBySlug("making-a-home-safer-after-a-fall")!;

export const metadata: Metadata = guideMetadata(guide);

const SOURCES = [
  {
    label: "CDC, facts about older adult falls",
    href: "https://www.cdc.gov/falls/data-research/facts-stats/index.html",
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
        After a fall, or a near miss that scared everybody, the house needs a
        slow walk-through with fresh eyes. Most of what makes a home
        dangerous has been there for thirty years, and nobody sees it any
        more.
      </Lead>

      <P>
        The good news is that most of the fixes are small. A good number of
        them cost nothing, and you can do several before you go to bed
        tonight.
      </P>

      <KeyNumbers>
        <KeyNumber
          value="1 in 4"
          label="Older adults fall each year"
          note="More than one in four, age 65 and up"
        />
        <KeyNumber
          value="2x"
          label="The chance of falling again"
          note="Falling once doubles it"
        />
        <KeyNumber
          value="Under half"
          label="Tell their doctor"
          note="Of those who fall"
        />
      </KeyNumbers>

      <P>
        Those figures come from the CDC, and the second one is the reason to
        act this week. A first fall is a warning as much as an accident, so
        do not wait to see if it happens again.
      </P>

      <H2>Start with the floors</H2>

      <UL>
        <LI>
          Take up the throw rugs and small area rugs. All of them, including
          the one she is fond of. The National Institute on Aging&rsquo;s
          advice is simply not to use them.
        </LI>
        <LI>
          Check that every carpet is fixed firmly to the floor, with no
          curled edges or loose seams.
        </LI>
        <LI>
          Clear the walking paths. No shoes, newspapers, laundry baskets, or
          boxes on the floor or on the steps.
        </LI>
        <LI>
          Run electrical cords along the walls, never across a path. That
          includes phone chargers.
        </LI>
        <LI>
          Move low furniture, especially coffee tables and footstools, out
          of the line between the chair, the bathroom, and the bed.
        </LI>
        <LI>
          Wipe up spills straight away, and keep everyone off a freshly
          mopped floor until it is dry.
        </LI>
        <LI>
          Know where the dog or cat is whenever they are standing or
          walking. A pet underfoot is easy to trip over.
        </LI>
      </UL>

      <H2>Then the lighting</H2>

      <P>
        Eyesight is not as sharp as it used to be, and a dim hallway hides
        the thing she is about to trip on. Walk the route from the bed to the bathroom after
        dark and see what you can actually make out.
      </P>

      <UL>
        <LI>
          Put plug-in night lights along that route. The kind that come on by
          themselves when it gets dark, or when someone walks past, are worth
          the few extra cents.
        </LI>
        <LI>
          Replace dim or dead bulbs in halls, on the porch, and over the
          steps.
        </LI>
        <LI>
          Make sure there is a light switch at both ends of a long hall, and
          at the top and bottom of any stairs.
        </LI>
        <LI>
          Leave the porch light on whenever someone will be coming in after
          dark.
        </LI>
      </UL>

      <H2>The bathroom</H2>

      <P>
        The bathroom has more hard, wet surfaces than any other room in the
        house.
      </P>

      <UL>
        <LI>
          Have grab bars mounted next to the toilet, and both inside and
          outside the tub or shower. A towel rail is not a grab bar. It will
          come off the wall under a person&rsquo;s weight.
        </LI>
        <LI>
          Put non-skid mats or strips on every surface that gets wet,
          including the floor of the tub.
        </LI>
        <LI>
          Leave a light on in the bathroom overnight, or use an automatic
          night light.
        </LI>
        <LI>
          Ask the doctor whether a shower chair or a raised toilet seat makes
          sense. If standing in the shower has become frightening, sitting
          down often solves it.
        </LI>
      </UL>

      <H2>Stairs and steps</H2>

      <UL>
        <LI>
          Handrails on both sides, and check that they are solid. Pull on
          them hard yourself.
        </LI>
        <LI>Nothing stored on the steps, ever.</LI>
        <LI>
          Fix broken or uneven steps at the front and back doors, and add
          non-slip material to outdoor steps.
        </LI>
        <LI>
          Keep hands free for the rail. Whatever is being carried should
          never block the view of the next step.
        </LI>
        <LI>
          Think about a grab bar by the front door, for balance while
          locking and unlocking it.
        </LI>
      </UL>

      <H2>The bedroom</H2>

      <UL>
        <LI>
          A lamp or light switch that can be reached without getting out of
          bed.
        </LI>
        <LI>A flashlight in the nightstand for when the power goes out.</LI>
        <LI>
          A charged phone within reach of the bed, and another within reach
          of the floor if you can manage it.
        </LI>
        <LI>
          A clear path on the side of the bed they actually get out of.
        </LI>
      </UL>

      <H2>The kitchen</H2>

      <UL>
        <LI>
          Move the everyday pots, plates, and food to shelves between waist
          and shoulder height, so there is no climbing and no deep bending.
        </LI>
        <LI>
          No standing on chairs. If there is a step stool in the house, it
          should be steady, have a rail on top, and be used with someone
          standing by.
        </LI>
        <LI>
          Put a chair or stool at the counter so food can be prepared
          sitting down. Tiredness and loss of balance often come
          together.
        </LI>
      </UL>

      <H2>What is on their feet</H2>

      <P>
        Footwear gets overlooked more than anything else here. The
        advice from the National Institute on Aging is non-skid, rubber-soled,
        low-heeled shoes that support the whole foot. That rules out backless
        slippers and smooth soles, and it rules out walking around in
        socks, which on a wood or vinyl floor is like walking on ice.
      </P>

      <P>
        A pair of proper house shoes, kept by the bed and worn every time,
        is one of the cheapest fixes on this page.
      </P>

      <H2>Getting up at night</H2>

      <P>
        The trip to the bathroom in the dark deserves its own plan. The
        person is half asleep, in a hurry, and often barefoot. Work on
        each of those.
      </P>

      <UL>
        <LI>
          Stand up slowly. Getting up too fast can make blood pressure drop
          and leave a person wobbly. Sit on the edge of the bed for a moment
          first, feet on the floor, before standing.
        </LI>
        <LI>Shoes on before the first step, not after.</LI>
        <LI>Light the whole route, as above.</LI>
        <LI>
          If the rush to the bathroom is the problem, tell the doctor.
          Urgency raises the risk of falling, and it is often
          treatable.
        </LI>
        <LI>
          Ask the doctor whether a bedside commode would be sensible for the
          night hours.
        </LI>
      </UL>

      <H2>Make sure they can call for help</H2>

      <P>
        A fall is worse when nobody knows about it. A charged cell phone
        carried in a pocket from room to room is the simplest answer. An
        emergency button worn on the wrist or around the neck is another,
        though there is usually a monthly fee. Put a large-print list of
        numbers by each house phone, and save family under favorites on the
        cell phone.
      </P>

      <Callout title="Tell the doctor, even if nothing was hurt">
        <P>
          Fewer than half of older people who fall tell their doctor. Yet a
          fall can be the first sign of a new medical problem, a medication
          that is causing dizziness, or eyesight that needs correcting, and
          those can be treated. Bring a full list of medications and ask
          directly whether any of them could be affecting balance. The doctor
          may also arrange for a therapist or nurse to visit and assess the
          house.
        </P>
      </Callout>

      <P>
        Call 911 rather than the doctor&rsquo;s office for a fall with a blow
        to the head, severe pain, a limb that cannot bear weight, or any
        confusion afterward.
      </P>

      <Callout title="Where we fit">
        <P>
          Rails and night lights help a great deal, but for some people the
          risky moments are the ones that need another person. Those are
          getting out of the tub, getting dressed, and getting up from a low
          chair. Our caregivers give hands-on, non-medical help with those
          as part of{" "}
          <A href="/services/personal-care">personal care</A>, and can keep
          the floors clear and the kitchen within reach as part of{" "}
          <A href="/services/meals-and-homemaking">meals and homemaking</A>.
          Call {site.phone} and tell {site.firstName} what happened. She will
          tell you honestly whether she thinks you need help yet.
        </P>
      </Callout>

      <NotAdvice>
        This is a general checklist, not a medical or professional home
        safety assessment. We do not install equipment or provide therapy.
        Decisions about walking aids, medications, and equipment belong with
        your parent&rsquo;s doctor.
      </NotAdvice>
    </GuideShell>
  );
}
