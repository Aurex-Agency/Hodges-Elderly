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

const guide = guideBySlug("how-to-talk-to-a-parent-about-accepting-help")!;

export const metadata: Metadata = guideMetadata(guide);

const SOURCES = [
  {
    label:
      "AARP, How to Care for an Aging Parent Who Resists Help (why older adults refuse help, and what eases it)",
    href: "https://www.aarp.org/caregiving/life-balance/when-aging-parents-resist-help/",
  },
  {
    label: "National Institute on Aging, Aging in Place: Growing Older at Home",
    href: "https://www.nia.nih.gov/health/aging-place/aging-place-growing-older-home",
  },
  {
    label:
      "CDC, older adult falls data (one in four older adults reports a fall each year)",
    href: "https://www.cdc.gov/falls/data-research/index.html",
  },
];

export default function Page() {
  return (
    <GuideShell guide={guide} sources={SOURCES}>
      <Lead>
        You have noticed the mail, the fridge, and the way she holds the
        counter when she crosses the kitchen. You raise it, carefully, and she
        says she is fine. The conversation is over in under a minute.
      </Lead>

      <P>
        That is how it goes for nearly everyone the first time. It does not
        mean you said it wrong, and it does not mean the answer is no for
        good. It means the subject is bigger for her than it is for you.
      </P>

      <P>
        Here is how to bring it up in a way that leaves the door open.
      </P>

      <H2>What &ldquo;I am fine&rdquo; is protecting</H2>

      <P>
        When a geriatrics researcher asked groups of older adults why they
        turned help down, the reasons were not stubbornness. They were afraid
        of losing their independence, of becoming a burden on their family, of
        being taken advantage of, and of giving up control over their own
        lives.
      </P>

      <P>
        Read that list again before you start. Your father is not arguing
        about whether the laundry is getting done. He is arguing about whether
        this is the first step toward leaving his house. If you answer the
        laundry and ignore the fear, you will lose the argument every time.
      </P>

      <P>
        So say the true thing out loud, early. Help at home is how people
        stay at home. That is the whole point of it.
      </P>

      <H2>Pick the moment</H2>

      <UL>
        <LI>
          Not when either of you is tired or angry. Nothing useful gets
          said, and what does get said is remembered.
        </LI>
        <LI>
          Not in front of an audience. A parent who feels outnumbered at the
          Sunday table will dig in to save face.
        </LI>
        <LI>
          Not in the hour after a scare. Wait a day, then come back to it
          while it is still fresh.
        </LI>
        <LI>
          Somewhere ordinary, while you are doing something else. Shelling
          peas, folding towels, sitting on the porch. Side by side is easier
          than face to face.
        </LI>
        <LI>
          One of you, not all of you. Agree among the siblings who she is
          most likely to hear it from, and let that person go alone.
        </LI>
      </UL>

      <P>
        The best time of all is before much help is needed, while the choices
        are still wide and nobody is deciding in a hurry.
      </P>

      <H2>Words that work, and words that backfire</H2>

      <P>
        Ask instead of tell. Describe what you saw instead of what you think
        it means. Talk about one task instead of their whole life.
      </P>

      <UL>
        <LI>
          Say &ldquo;What is the hardest part of the day lately?&rdquo;
          Not &ldquo;You cannot manage on your own any more.&rdquo;
        </LI>
        <LI>
          Say &ldquo;I noticed the tub is hard to step into. How would you
          want to solve that?&rdquo; Not &ldquo;You are going to fall and
          break a hip.&rdquo;
        </LI>
        <LI>
          Say &ldquo;I worry on the days I cannot get over here. It would
          help me to know someone had been by.&rdquo; Not &ldquo;You need
          someone watching you.&rdquo;
        </LI>
        <LI>
          Say &ldquo;Would you try someone for the housework, a couple of
          mornings?&rdquo; Not &ldquo;We have decided you are getting a
          caregiver.&rdquo;
        </LI>
        <LI>
          Say &ldquo;I want you in this house as long as you want to be
          here.&rdquo; Not &ldquo;If this keeps up, it will be a nursing
          home.&rdquo;
        </LI>
      </UL>

      <P>
        Notice that the third one is about you. That is honest, and it often
        works when nothing else does. Plenty of parents who will not accept
        help for their own sake will accept it to take a weight off a
        daughter.
      </P>

      <P>
        Then stop talking. Let the silence sit. The first thing they say
        after a long pause is usually the real objection, and it is rarely
        the one you expected. A stranger in the house. Somebody going through
        her kitchen. What the neighbors will think.
      </P>

      <H2>Start small</H2>

      <P>
        Do not open with the whole plan. Open with the one thing they have
        already complained about. Nobody accepts help with getting old, but
        plenty of people accept help with the floors.
      </P>

      <UL>
        <LI>
          Begin with the least personal task.{" "}
          <A href="/services/meals-and-homemaking">Cooking and housekeeping</A>{" "}
          is an easier yes than help in the bathroom.
        </LI>
        <LI>
          Keep it short. A few hours, a couple of days a week.
        </LI>
        <LI>
          Call it a trial, and mean it. &ldquo;Try it for a month. If you
          hate it, we stop.&rdquo;
        </LI>
        <LI>
          Let trust do the rest. Once a caregiver is a familiar face, help
          with a shower stops being help from a stranger.
        </LI>
      </UL>

      <H2>Let them keep control</H2>

      <P>
        The fear underneath all of this is losing say over their own life, so
        hand as many decisions back as you can. Give choices wherever there
        is one to give.
      </P>

      <UL>
        <LI>Which days, and what time of day</LI>
        <LI>What the caregiver does, and what she leaves alone</LI>
        <LI>How things are done in their kitchen and their laundry room</LI>
        <LI>Whether they meet the caregiver first, and whether she stays</LI>
      </UL>

      <P>
        Have them in the room when you talk to an agency, and make sure the
        agency talks to them and not over them. Being handed a caregiver and
        choosing one are very different experiences. Our guide on{" "}
        <A href="/guides/how-to-choose-an-in-home-care-agency">
          what to ask an in-home care agency
        </A>{" "}
        has questions they can ask themselves.
      </P>

      <H2>When the answer is no</H2>

      <P>
        Then it is no, for today. An adult who understands the risks is
        allowed to make a choice you think is a mistake. Hard as that is, the
        relationship is worth more than winning this round, because your
        parent needs to know you will still be there whatever they decide.
      </P>

      <UL>
        <LI>
          Do not go around them. Help that arrives as an ambush usually gets
          sent home within the week, and the next conversation is harder.
        </LI>
        <LI>
          Give it time. People who have slowed down need longer to get used
          to a new idea. Several conversations is normal.
        </LI>
        <LI>
          Ask what would change their mind. &ldquo;What would have to happen
          for you to want some help?&rdquo; Remember the answer.
        </LI>
        <LI>
          Bring in a voice that is not yours. A doctor, a pastor, or a friend
          from church who already has help at home can say what a son or
          daughter cannot.
        </LI>
        <LI>
          Say what you can and cannot keep doing. You are allowed limits of
          your own, and saying them calmly is not a threat.
        </LI>
        <LI>
          Come back to it. When something changes, the answer may change too.
        </LI>
      </UL>

      <Callout title="When you cannot wait">
        <P>
          Patience is right for most of this, and wrong for some of it.
          Falls are the leading cause of injury for adults 65 and older, and
          about one in four older adults reports falling each year. If any of
          these have happened, the conversation moves to this week:
        </P>
        <P>
          A fall with an injury, or more than one fall. A burner or the oven
          left on. Medication being skipped or doubled. Clear weight loss.
          Getting lost somewhere familiar. A spouse who is doing the caring
          and is going under.
        </P>
        <P>
          Start with their doctor, and say exactly what you have seen. Some
          of what looks like decline has a cause that can be treated. If you
          believe someone is in danger right now, call 911.
        </P>
      </Callout>

      <P>
        Even then, keep them in it. &ldquo;I cannot leave this alone any
        longer, so help me work out what we do&rdquo; is still a
        conversation. It is not a verdict. Our list of{" "}
        <A href="/guides/signs-a-parent-needs-help-at-home">
          signs a parent needs help at home
        </A>{" "}
        can help you tell which side of that line you are on.
      </P>

      <Callout title="Where we fit">
        <P>
          {site.name} provides non-medical help at home, and a parent who is
          not sure they want it is nothing new to us. If it would help to
          talk it through before you raise it, call {site.phone}.{" "}
          {site.firstName} will ask what a normal day looks like and tell you
          honestly whether she thinks it is time. If your parent would rather
          ask the questions themselves, that is even better.
        </P>
      </Callout>

      <NotAdvice>
        This is general guidance on a hard conversation, not medical or legal
        advice. Sudden confusion, a fall with any injury, or a rapid change
        in how someone is acting should go to a doctor, not to a care agency.
      </NotAdvice>
    </GuideShell>
  );
}
