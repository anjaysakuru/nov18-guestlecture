import type { ReactNode } from "react";

/** Position of the signature "experiment ball" in 1920x1080 slide space (center x/y, diameter s). */
export type Ball = { x: number; y: number; s: number; hidden?: boolean };
/** Up to three balls per step: the main ball plus two that split off and merge back. */
export type BallStep = [Ball, Ball?, Ball?];

export type Slide = {
  title: string;
  steps: number;
  balls: BallStep[]; // one entry per step
  render: (n: number, step: number) => ReactNode;
};

function Frame({ n, children, grid = false }: { n: number; children: ReactNode; grid?: boolean }) {
  return (
    <div className={`slide-content ${grid ? "slide-grid-bg" : ""}`}>
      <div className="absolute inset-x-[120px] top-[64px] flex items-center justify-between text-muted-foreground">
        <span className="slide-chrome">Experimenting · Guest Lecture</span>
        <span className="slide-page">{String(n).padStart(2, "0")} / {String(TOTAL).padStart(2, "0")}</span>
      </div>
      <div className="absolute inset-x-[120px] top-[150px] bottom-[110px]">{children}</div>
      <div className="absolute inset-x-[120px] bottom-[56px] h-[6px] bg-secondary">
        <div className="h-full bg-primary" style={{ width: `${(n / TOTAL) * 100}%` }} />
      </div>
    </div>
  );
}

/** Step reveal: fades/slides in once the current step reaches `at`. */
function R({ at, step, children, className = "" }: { at: number; step: number; children: ReactNode; className?: string }) {
  return <div className={`reveal ${step >= at ? "reveal-on" : ""} ${className}`}>{children}</div>;
}

function Kicker({ children }: { children: ReactNode }) {
  return <p className="slide-kicker text-primary">{children}</p>;
}

const ROW_Y = [373, 536, 702];

function Story({
  n,
  step,
  k,
  title,
  did,
  learned,
  result,
  skill,
  image,
  imageAlt,
}: {
  n: number;
  step: number;
  k: string;
  title: string;
  did: string;
  learned: string;
  result: string;
  skill: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <Frame n={n}>
      <div className="flex h-full gap-[100px]">
        <div className="flex w-[640px] flex-col justify-between">
          <div>
            <Kicker>{k}</Kicker>
            <h2 className="slide-title mt-6">{title}</h2>
            <img
              src={image}
              alt={imageAlt}
              className="mt-8 h-[220px] w-full rounded-2xl object-cover"
            />
          </div>
          <div className="inline-flex w-fit rounded-full border-2 border-highlight px-6 py-3 slide-chrome text-highlight">Skill: {skill}</div>
        </div>
        <div className="flex flex-1 flex-col justify-center gap-10">
          {[["The experiment", did], ["What surprised us", learned], ["What it changed", result]].map(([h, t], i) => (
            <R key={h} at={i + 1} step={step}>
              <div className={`flex gap-8 border-l-[6px] pl-8 ${step === i + 1 ? "border-primary" : "border-primary/40"}`}>
                <div>
                  <p className="slide-caption font-semibold uppercase tracking-[.15em] text-muted-foreground">{i + 1}. {h}</p>
                  <p className="slide-body mt-2 max-w-[900px]">{t}</p>
                </div>
              </div>
            </R>
          ))}
        </div>
      </div>
    </Frame>
  );
}

const storyBalls: BallStep[] = [
  [{ x: 560, y: 760, s: 220 }],
  [{ x: 863, y: ROW_Y[0]!, s: 64 }],
  [{ x: 863, y: ROW_Y[1]!, s: 64 }],
  [{ x: 863, y: ROW_Y[2]!, s: 64 }],
];

const CARD_X = [387, 960, 1533];
const SKILL_X = [389, 960, 1531];
const LESSON = [
  { x: 72, y: 285 },
  { x: 963, y: 285 },
  { x: 72, y: 497 },
  { x: 963, y: 497 },
];
const ACTIVITY_X = [620, 1188, 1755];

export const slides: Slide[] = [
  {
    title: "Title",
    steps: 1,
    balls: [[{ x: 1600, y: 760, s: 220 }]],
    render: (n) => (
      <Frame n={n} grid>
        <div className="relative flex h-full items-center">
          <img
            src="/images/basketball-hoop.jpg"
            alt="Basketball rising toward a hoop in a packed arena"
            className="absolute right-0 top-[48px] h-[680px] w-[650px] rounded-[36px] object-cover"
          />
          <div className="absolute right-0 top-[48px] h-[680px] w-[650px] rounded-[36px] bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
          <div className="relative z-10 max-w-[1050px]">
            <Kicker>Management, Leadership & Communication in Sport</Kicker>
            <h1 className="slide-title-lg mt-8">The World Is<br />Your <span className="text-primary">Lab</span></h1>
            <p className="slide-subtitle mt-10 max-w-[1000px] text-muted-foreground">Experimenting as a discovery skill — notes from building an NIL marketplace</p>
            <p className="slide-body mt-16"><span className="font-semibold">Anjay Sakuru</span> <span className="text-muted-foreground">· Founder & CTO, CollegiateX</span></p>
          </div>
        </div>
      </Frame>
    ),
  },
  {
    title: "Why experiment",
    steps: 3,
    balls: [
      [{ x: 1020, y: 360, s: 150 }],
      [{ x: 72, y: 710, s: 60 }],
      [{ x: 1745, y: 740, s: 56 }],
    ],
    render: (n, step) => (
      <Frame n={n}>
        <div className="grid h-full grid-cols-2 items-center gap-[120px]">
          <div>
            <Kicker>Why experiment?</Kicker>
            <p className="slide-title-sm mt-8">Questioning, observing & networking tell you <span className="text-muted-foreground">what was</span> and <span className="text-muted-foreground">what is.</span></p>
            <R at={1} step={step}>
              <p className="slide-title-sm mt-10 text-primary">Experiments tell you what might work.</p>
            </R>
          </div>
          <R at={2} step={step}>
            <blockquote className="flex items-start gap-8 rounded-2xl bg-card p-12">
              <div className="flex-1">
                <p className="slide-body-lg italic">“The only way to know how a complex system will behave — after you modify it — is to modify it and see how it behaves.”</p>
                <p className="slide-caption mt-8 text-muted-foreground">— George Box, British Statistician (1919–2013)</p>
              </div>
              <img
                src="/images/george-box.jpg"
                alt="George Box"
                className="h-[180px] w-[210px] rounded-xl object-cover"
              />
            </blockquote>
          </R>
        </div>
      </Frame>
    ),
  },
  {
    title: "Three ways",
    steps: 4,
    balls: [
      [{ x: 960, y: 640, s: 320 }],
      ...CARD_X.map((x) => [{ x: x + 170, y: 285, s: 70 }] as BallStep),
    ],
    render: (n, step) => (
      <Frame n={n}>
        <Kicker>The reading · Three ways innovators experiment</Kicker>
        <div className="mt-16 grid grid-cols-3 gap-10">
          {[
            {
              num: "01",
              title: "Try new experiences",
              description: "Step outside your world — new places, industries, people and skills.",
              image: "/images/new-experiences.jpg",
              imageAlt: "Hikers exploring a mountain trail",
            },
            {
              num: "02",
              title: "Take things apart",
              description: "Physically or intellectually. Break a product, process or idea into pieces.",
              image: "/images/social-phone.jpg",
              imageAlt: "A person examining a smartphone",
            },
            {
              num: "03",
              title: "Pilots & prototypes",
              description: "Test the idea small, in the real world, before you bet big.",
              image: "/images/pilot-workshop.jpg",
              imageAlt: "A team testing and discussing ideas with sticky notes",
            },
          ].map(({ num, title, description, image, imageAlt }, i) => (
            <R key={num} at={i + 1} step={step}>
              <div className="flex min-h-[600px] flex-col overflow-hidden rounded-2xl border-2 border-border bg-card">
                <img src={image} alt={imageAlt} className="h-[220px] w-full object-cover" />
                <div className="flex flex-1 flex-col p-10">
                  <span className="font-display text-[120px] leading-[.8] text-primary">{num}</span>
                  <h3 className="slide-subtitle mt-8 font-semibold">{title}</h3>
                  <p className="slide-body mt-5 text-muted-foreground">{description}</p>
                </div>
              </div>
            </R>
          ))}
        </div>
      </Frame>
    ),
  },
  {
    title: "Context",
    steps: 2,
    balls: [
      [{ x: 1640, y: 250, s: 160 }],
      [{ x: 1600, y: 780, s: 240 }],
    ],
    render: (n, step) => (
      <Frame n={n} grid>
        <div className="flex h-full flex-col justify-center">
          <Kicker>My lab</Kicker>
          <h2 className="slide-title mt-8 max-w-[1500px]">CollegiateX connects college athletes with <span className="text-primary">macro, micro & nano</span> influence to regional brands.</h2>
          <R at={1} step={step}>
            <p className="slide-body-lg mt-12 max-w-[1150px] text-muted-foreground">A brand-new market (NIL) means no playbook. Three small experiments from our early days:</p>
          </R>
        </div>
      </Frame>
    ),
  },
  {
    title: "Story 1",
    steps: 4,
    balls: storyBalls,
    render: (n, step) => (
      <Story n={n} step={step} k="Story 1" title="Auditing athletes' socials" skill="Taking things apart"
        image="/images/social-phone.jpg"
        imageAlt="A person using a smartphone, representing athletes' social profiles"
        did="To find athletes for early deals, we logged followers, total posts, posting frequency, public vs. private accounts."
        learned="Many athletes had a very weak social presence — the talent was there, the audience wasn't."
        result="A new idea: NILab (Name & Image Lab), an NIL education service." />
    ),
  },
  {
    title: "Story 2",
    steps: 4,
    balls: storyBalls,
    render: (n, step) => (
      <Story n={n} step={step} k="Story 2" title="Hand-holding pilot deals" skill="Pilots & prototypes"
        image="/images/sport-arena.jpg"
        imageAlt="A basketball arena during a game"
        did="We hand-managed a few ~2-month brand–athlete deals and tracked how the content performed."
        learned="Repeating similar content killed engagement — later posts needed paid boosts to be seen."
        result="A working understanding of social algorithms, learned in the field, not in a deck." />
    ),
  },
  {
    title: "Story 3",
    steps: 4,
    balls: storyBalls,
    render: (n, step) => (
      <Story n={n} step={step} k="Story 3" title="Borrowing other people's experience" skill="Trying new experiences"
        image="/images/team-discussion.jpg"
        imageAlt="A small team working together around a table"
        did="We set up calls between our founding team and IU alumni with sales and marketing backgrounds."
        learned="Outsiders quickly spotted the visible basics we'd overlooked — algorithms, how to pitch athletes."
        result="Cheap, fast learning that shaped how we sell CollegiateX to student-athletes." />
    ),
  },
  {
    title: "Lessons",
    steps: 5,
    balls: [
      [{ x: 1500, y: 800, s: 260 }],
      ...LESSON.map((p) => [{ ...p, s: 64 }] as BallStep),
    ],
    render: (n, step) => (
      <Frame n={n}>
        <Kicker>What I'd tell my earlier self</Kicker>
        <div className="mt-14 grid grid-cols-2 gap-x-[100px] gap-y-14">
          {[
            ["Start small & cheap", "A spreadsheet and a few deals beat months of planning."],
            ["Expect the side door", "Our best idea (NILab) came from an experiment about something else."],
            ["Failure is data", "PayPal began as a PalmPilot app. The pivot was the experiment paying off."],
            ["Write it down", "Documenting results is what turns activity into learning."],
          ].map(([h, t], i) => (
            <R key={h} at={i + 1} step={step}>
              <div className="flex gap-8">
                <span className="slide-title w-[44px] text-center text-highlight">{i + 1}</span>
                <div>
                  <h3 className="slide-subtitle font-semibold">{h}</h3>
                  <p className="slide-body mt-3 text-muted-foreground">{t}</p>
                </div>
              </div>
            </R>
          ))}
        </div>
      </Frame>
    ),
  },
  {
    title: "The Founder's Toolkit",
    steps: 4,
    balls: [
      [
        { x: 960, y: 640, s: 260 },
        { x: 960, y: 640, s: 260, hidden: true },
        { x: 960, y: 640, s: 260, hidden: true },
      ],
      ...SKILL_X.map((x) => [{ x, y: 520, s: 90 }] as BallStep),
    ],
    render: (n, step) => (
      <Frame n={n}>
        <Kicker>Beyond the experiments · Skills for any venture</Kicker>
        <h2 className="slide-title-sm mt-5">The Founder's Toolkit</h2>
        <p className="slide-subtitle mt-2 text-muted-foreground">Leading Through Uncertainty</p>
        <p className="slide-body mt-4">
          Experiments happen with people. These habits help any team build through uncertainty.
        </p>
        <div className="mt-8 grid grid-cols-3 gap-8">
          {[
            {
              title: "Management",
              lesson: "Align on outcomes—not tasks.",
              detail: "Name the problem, this week's success, and guardrails—then trust the team to choose how.",
              image: "/images/founder-management.svg",
              imageAlt: "A path with milestones leading toward a target",
            },
            {
              title: "Leadership",
              lesson: "Keep the person separate from the hypothesis.",
              detail: "Treat decisions as hypotheses. Make it safe to test and to be wrong.",
              image: "/images/founder-leadership.svg",
              imageAlt: "Two teammates discussing a hypothesis card",
            },
            {
              title: "Communication",
              lesson: "Translate features into value.",
              detail: "What do they gain? How much effort? What's the next step?",
              image: "/images/founder-communication.svg",
              imageAlt: "A speech bubble with a clear message and next step",
            },
          ].map(({ title, lesson, detail, image, imageAlt }, i) => (
            <R key={title} at={i + 1} step={step}>
              <div className="flex h-[530px] flex-col overflow-hidden rounded-2xl border-2 border-border bg-card">
                <img
                  src={image}
                  alt={imageAlt}
                  className="h-[180px] w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-7">
                  <p className="slide-caption font-semibold uppercase tracking-[.15em] text-primary">
                    {title}
                  </p>
                  <h3 className="slide-body-lg mt-4 font-semibold">{lesson}</h3>
                  <p className="slide-body mt-4 text-muted-foreground">{detail}</p>
                </div>
              </div>
            </R>
          ))}
        </div>
      </Frame>
    ),
  },
  {
    title: "Your turn",
    steps: 4,
    balls: [
      [{ x: 1640, y: 200, s: 180 }],
      ...ACTIVITY_X.map((x) => [{ x, y: 840, s: 50 }] as BallStep),
    ],
    render: (n, step) => (
      <Frame n={n} grid>
        <div className="flex h-full flex-col justify-center">
          <Kicker>Your turn · 3 minutes with a neighbor</Kicker>
          <h2 className="slide-title mt-8 max-w-[1500px]">Pick a sport org you care about. Design one experiment you could run <span className="text-primary">next week</span> for under $100.</h2>
          <div className="mt-12 grid grid-cols-3 gap-6">
            {[
              {
                question: "What's your “what if?”",
                image: "/images/lab-experiment.jpg",
                imageAlt: "Laboratory glassware arranged for a hands-on experiment",
              },
              {
                question: "What will you measure?",
                image: "/images/analytics-dashboard.jpg",
                imageAlt: "A dashboard displaying charts and performance metrics",
              },
              {
                question: "What would surprise you?",
                image: "/images/team-brainstorm.jpg",
                imageAlt: "A small team discussing ideas around a table",
              },
            ].map(({ question, image, imageAlt }, i) => (
              <R key={question} at={i + 1} step={step}>
                <div className="overflow-hidden rounded-2xl border-2 border-border bg-card">
                  <img src={image} alt={imageAlt} className="h-[220px] w-full object-cover" />
                  <p className="slide-body px-8 py-6">{question}</p>
                </div>
              </R>
            ))}
          </div>
        </div>
      </Frame>
    ),
  },
  {
    title: "Thank you",
    steps: 1,
    balls: [[{ x: 1480, y: 560, s: 480 }]],
    render: (n) => (
      <Frame n={n}>
        <div className="flex h-full flex-col items-start justify-center">
          <p className="slide-body-lg max-w-[1100px] italic text-muted-foreground">“I haven't failed… I've just found 10,000 ways that will not work.” — Thomas Edison</p>
          <h2 className="slide-title-lg mt-12">Questions<span className="text-primary">?</span></h2>
          <p className="slide-body mt-12">Anjay Sakuru · Founder & CTO, CollegiateX</p>
        </div>
      </Frame>
    ),
  },
];

export const TOTAL = slides.length;

/** Next/previous (slide, step) position; slides are 1-based, steps 0-based. */
export function advance(slide: number, step: number, dir: 1 | -1): { slide: number; step: number } {
  const steps = slides[slide - 1]?.steps ?? 1;
  if (dir === 1) {
    if (step < steps - 1) return { slide, step: step + 1 };
    if (slide < TOTAL) return { slide: slide + 1, step: 0 };
    return { slide, step };
  }
  if (step > 0) return { slide, step: step - 1 };
  if (slide > 1) return { slide: slide - 1, step: (slides[slide - 2]?.steps ?? 1) - 1 };
  return { slide, step };
}
