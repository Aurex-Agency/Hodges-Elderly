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

const guide = guideBySlug("home-health-vs-in-home-care")!;

export const metadata: Metadata = guideMetadata(guide);

const SOURCES = [
  {
    label:
      "MedlinePlus, National Library of Medicine, on home health care after an illness, injury, or procedure, and the referral it requires",
    href: "https://medlineplus.gov/ency/patientinstructions/000434.htm",
  },
  {
    label:
      "National Institute on Aging, services for older adults living at home, including home health care and personal care",
    href: "https://www.nia.nih.gov/health/caregiving/services-older-adults-living-home",
  },
  {
    label:
      "Administration for Community Living, glossary of care terms, including skilled care and personal care",
    href: "https://acl.gov/ltc/glossary",
  },
];

export default function Page() {
  return (
    <GuideShell guide={guide} sources={SOURCES}>
      <Lead>
        The two names are nearly the same, and people use them
        interchangeably, including people who work in hospitals. They are
        different services, from different agencies, doing different jobs.
        Calling the wrong one costs you a week you may not have.
      </Lead>

      <P>
        The short version: home health is medical care that comes to the
        house because a doctor ordered it. In-home care is everyday help that
        comes to the house because daily life has gotten too hard to manage
        alone.
      </P>

      <H2>Home health: medical care, at home, on a doctor&rsquo;s order</H2>

      <P>
        Home health is skilled care. It is delivered by nurses and
        therapists, and it exists to treat something. MedlinePlus, from the
        National Library of Medicine, describes it as the medical and support
        services provided at home after an illness, injury, or medical
        procedure.
      </P>

      <UL>
        <LI>A nurse checking and dressing a surgical wound</LI>
        <LI>A nurse managing medicines, injections, or a catheter</LI>
        <LI>
          Teaching the person and the family how to monitor blood pressure,
          weight, or blood sugar
        </LI>
        <LI>
          A physical therapist working on strength, balance, and walking
        </LI>
        <LI>
          An occupational therapist setting the house up so it is safe to
          move around in
        </LI>
        <LI>Help with medical equipment</LI>
      </UL>

      <P>
        Three things mark it out. It needs a referral from a doctor or other
        health care provider. It is tied to a particular medical need, so it
        is usually for a limited stretch, such as the weeks after a hospital
        stay, and the plan is looked at again as the person recovers. And the
        visits are for a purpose. The nurse comes, does what the plan calls
        for, and goes on to the next house.
      </P>

      <P>
        It is paid for by the person&rsquo;s health insurance, when a doctor
        orders it. The home health agency can tell you what applies.
      </P>

      <H2>In-home care: everyday help, for as long as it is needed</H2>

      <P>
        In-home care is non-medical. The Administration for Community Living
        defines personal care as non-skilled help with things like bathing,
        dressing, eating, getting in and out of a bed or chair, moving
        around, and using the bathroom. Nobody needs a nursing degree to do
        it. They need patience, steadiness, and time.
      </P>

      <UL>
        <LI>
          <A href="/services/personal-care">Personal care</A>: bathing,
          dressing, grooming, toileting, getting safely out of bed
        </LI>
        <LI>
          <A href="/services/meals-and-homemaking">Meals and homemaking</A>:
          cooking, dishes, laundry, changing the bed, keeping the kitchen
          and bathroom clean
        </LI>
        <LI>
          <A href="/services/companion-care">Companion care</A>: company,
          conversation, a shared meal, and someone who notices changes
        </LI>
        <LI>
          <A href="/services/respite-for-family">Respite</A>: someone to take
          over so the family caregiver can sleep, work, or leave the house
        </LI>
        <LI>Medication reminders, which are not the same as giving medicine</LI>
      </UL>

      <P>
        It is not tied to recovery from anything. It lasts for as long as
        the need lasts, which for many people is years. And the visits are
        long enough to get a person through a part of the day, not just a
        task.
      </P>

      <H2>Side by side</H2>

      <H3>Who comes</H3>
      <P>
        Home health sends nurses and therapists. In-home care sends a
        caregiver.
      </P>

      <H3>What they are there for</H3>
      <P>
        Home health treats a medical problem. In-home care gets someone
        washed, dressed, fed, and looked after.
      </P>

      <H3>How it starts</H3>
      <P>
        Home health starts with a doctor&rsquo;s order. In-home care starts
        with a family deciding they need help, and in our case with
        Mississippi Medicaid&rsquo;s{" "}
        <A href="/guides/elderly-and-disabled-waiver-north-mississippi">
          Elderly and Disabled Waiver
        </A>
        .
      </P>

      <H3>How long it lasts</H3>
      <P>
        Home health runs while the medical need runs. In-home care is
        ongoing.
      </P>

      <H3>What it will not do</H3>
      <P>
        A home health nurse is not there to cook supper or do the laundry. A
        caregiver does not do wound care, give injections, administer
        medication, or provide therapy.
      </P>

      <H2>How the two run side by side</H2>

      <P>
        They are not rivals. Very often a person needs both in the same
        month, and neither one notices the other&rsquo;s gap unless the
        family points it out.
      </P>

      <P>
        Picture your father home after a hip operation. A nurse comes twice a
        week to look at the incision. A physical therapist comes to get him
        walking. Each is in the house for a short visit. Neither of them is
        there at half past six in the morning when he needs to get to the
        bathroom, or at noon when he needs to eat, or on the day the sheets
        need changing.
      </P>

      <P>
        That is the caregiver&rsquo;s part. She has him up, washed, dressed,
        and fed before the therapist arrives, so the session is spent on
        walking and not on finding his shoes. She reminds him about the
        exercises he was given. She notices that he is more confused than
        yesterday, or that he is not eating, and she tells the family so the
        family can tell the nurse.
      </P>

      <Callout title="The usual pattern after a hospital stay">
        <P>
          Home health is often arranged by the hospital, and the family
          assumes help at home is now sorted. Then the visits turn out to be
          brief, and when the medical need is over they stop. The
          bathing, the meals, and the long hours alone were never part of
          it. If you can see that coming, start arranging everyday help
          while the nurses are still visiting, not after they finish.
        </P>
      </Callout>

      <H2>How to tell which one you are looking for</H2>

      <P>Ask what, specifically, is not getting done.</P>

      <UL>
        <LI>
          If it takes a nurse or a therapist to do it safely, such as a
          wound, an injection, a new medical device, or relearning to walk,
          you are looking for home health. Call the doctor.
        </LI>
        <LI>
          If it is something a capable family member would do if they lived
          there, such as a bath, a hot meal, clean clothes, or simply being
          in the house, you are looking for in-home care.
        </LI>
        <LI>
          If the honest answer is both, you need both, and that is normal.
        </LI>
      </UL>

      <P>
        A second test is time. If you expect the need to be over in a few
        weeks, it is probably medical recovery. If you cannot see an end to
        it, it is everyday care.
      </P>

      <H2>Who to call for each</H2>

      <P>
        For home health, start with the person&rsquo;s doctor. If they are
        in the hospital now, ask for the social worker or the discharge nurse
        before they come home, and ask plainly what has been ordered, how
        often someone will come, and for how long.
      </P>

      <P>
        For in-home care, you call an agency directly. If the care is to be
        paid for through the Elderly and Disabled Waiver, there is an
        application and an assessment first. Our guide on{" "}
        <A href="/guides/what-to-have-ready-for-the-medicaid-waiver-assessment">
          what to have ready for the assessment
        </A>{" "}
        covers that step, and{" "}
        <A href="/paying-for-care">paying for care</A> explains how Medicaid
        fits in.
      </P>

      <H2>One mix-up worth knowing about</H2>

      <P>
        A home health agency sometimes sends an aide who helps with bathing
        as part of the doctor&rsquo;s plan. That can look like in-home care,
        but it belongs to the medical plan, so ask how long it is expected to
        continue. Families are often caught out when it ends along with the
        nursing.
      </P>

      <Callout title="Where we fit">
        <P>
          {site.name} is the second kind. We provide non-medical in-home
          care: personal care, companionship, meals and homemaking, and
          respite. We are not a home health agency and we do not provide
          nursing or therapy. If you are not sure which one you need, call{" "}
          {site.phone} and describe what is going on. If it sounds like a job
          for a nurse, {site.firstName} will tell you so and suggest you
          start with the doctor.
        </P>
      </Callout>

      <NotAdvice>
        This is a general explanation of two kinds of service, not medical
        advice. What a person needs medically is for their doctor to decide,
        and what their health insurance covers is for the insurer and the
        home health agency to confirm.
      </NotAdvice>
    </GuideShell>
  );
}
