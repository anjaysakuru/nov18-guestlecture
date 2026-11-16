import type { ReactNode } from "react";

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

function Kicker({ children }: { children: ReactNode }) {
  return <p className="slide-kicker text-primary">{children}</p>;
}

function Story({ n, k, title, did, learned, result, skill }: { n: number; k: string; title: string; did: string; learned: string; result: string; skill: string }) {
  return (
    <Frame n={n}>
      <div className="flex h-full gap-[100px]">
        <div className="flex w-[640px] flex-col justify-between">
          <div>
            <Kicker>{k}</Kicker>
            <h2 className="slide-title mt-6">{title}</h2>
          </div>
          <div className="inline-flex w-fit rounded-full border-2 border-highlight px-6 py-3 slide-chrome text-highlight">Skill: {skill}</div>
        </div>
        <div className="flex flex-1 flex-col justify-center gap-10">
          {[["The experiment", did], ["What surprised us", learned], ["What it changed", result]].map(([h, t], i) => (
            <div key={h} className="flex gap-8 border-l-[6px] border-primary/40 pl-8 first:border-primary">
              <div>
                <p className="slide-caption font-semibold uppercase tracking-[.15em] text-muted-foreground">{i + 1}. {h}</p>
                <p className="slide-body mt-2 max-w-[900px]">{t}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

export const slides: { title: string; render: (n: number) => ReactNode }[] = [
  {
    title: "Title",
    render: (n) => (
      <Frame n={n} grid>
        <div className="flex h-full flex-col justify-center">
          <Kicker>Management, Leadership & Communication in Sport</Kicker>
          <h1 className="slide-title-lg mt-8">The World Is<br />Your <span className="text-primary">Lab</span></h1>
          <p className="slide-subtitle mt-10 max-w-[1100px] text-muted-foreground">Experimenting as a discovery skill — notes from building an NIL marketplace</p>
          <p className="slide-body mt-16"><span className="font-semibold">Anjay Sakuru</span> <span className="text-muted-foreground">· Founder & CTO, CollegiateX</span></p>
        </div>
      </Frame>
    ),
  },
  {
    title: "Why experiment",
    render: (n) => (
      <Frame n={n}>
        <div className="grid h-full grid-cols-2 items-center gap-[120px]">
          <div>
            <Kicker>Why experiment?</Kicker>
            <p className="slide-title-sm mt-8">Questioning, observing & networking tell you <span className="text-muted-foreground">what was</span> and <span className="text-muted-foreground">what is.</span></p>
            <p className="slide-title-sm mt-10 text-primary">Experiments tell you what might work.</p>
          </div>
          <blockquote className="rounded-2xl bg-card p-16">
            <p className="slide-body-lg italic">“The only way to know how a complex system will behave — after you modify it — is to modify it and see how it behaves.”</p>
            <p className="slide-caption mt-8 text-muted-foreground">— George Box, statistician</p>
          </blockquote>
        </div>
      </Frame>
    ),
  },
  {
    title: "Three ways",
    render: (n) => (
      <Frame n={n}>
        <Kicker>The reading · Three ways innovators experiment</Kicker>
        <div className="mt-16 grid grid-cols-3 gap-10">
          {[
            ["01", "Try new experiences", "Step outside your world — new places, industries, people and skills."],
            ["02", "Take things apart", "Physically or intellectually. Break a product, process or idea into pieces."],
            ["03", "Pilots & prototypes", "Test the idea small, in the real world, before you bet big."],
          ].map(([num, h, t]) => (
            <div key={num} className="flex min-h-[520px] flex-col rounded-2xl border-2 border-border bg-card p-12">
              <span className="slide-stat text-primary">{num}</span>
              <h3 className="slide-subtitle mt-10 font-semibold">{h}</h3>
              <p className="slide-body mt-6 text-muted-foreground">{t}</p>
            </div>
          ))}
        </div>
      </Frame>
    ),
  },
  {
    title: "Context",
    render: (n) => (
      <Frame n={n} grid>
        <div className="flex h-full flex-col justify-center">
          <Kicker>My lab</Kicker>
          <h2 className="slide-title mt-8 max-w-[1500px]">CollegiateX connects college athletes with <span className="text-primary">macro, micro & nano</span> influence to regional brands.</h2>
          <p className="slide-body-lg mt-12 max-w-[1200px] text-muted-foreground">A brand-new market (NIL) means no playbook. Three small experiments from our early days:</p>
        </div>
      </Frame>
    ),
  },
  {
    title: "Story 1",
    render: (n) => (
      <Story n={n} k="Story 1" title="Auditing athletes' socials" skill="Taking things apart"
        did="To find athletes for early deals, we logged followers, total posts, posting frequency, public vs. private accounts."
        learned="Many athletes had a very weak social presence — the talent was there, the audience wasn't."
        result="A new idea: NILab (Name & Image Lab), an NIL education service." />
    ),
  },
  {
    title: "Story 2",
    render: (n) => (
      <Story n={n} k="Story 2" title="Hand-holding pilot deals" skill="Pilots & prototypes"
        did="We hand-managed a few ~2-month brand–athlete deals and tracked how the content performed."
        learned="Repeating similar content killed engagement — later posts needed paid boosts to be seen."
        result="A working understanding of social algorithms, learned in the field, not in a deck." />
    ),
  },
  {
    title: "Story 3",
    render: (n) => (
      <Story n={n} k="Story 3" title="Borrowing other people's experience" skill="Trying new experiences"
        did="We set up calls between our founding team and IU alumni with sales and marketing backgrounds."
        learned="Outsiders quickly spotted the visible basics we'd overlooked — algorithms, how to pitch athletes."
        result="Cheap, fast learning that shaped how we sell CollegiateX to student-athletes." />
    ),
  },
  {
    title: "Lessons",
    render: (n) => (
      <Frame n={n}>
        <Kicker>What I'd tell my earlier self</Kicker>
        <div className="mt-14 grid grid-cols-2 gap-x-[100px] gap-y-14">
          {[
            ["Start small & cheap", "A spreadsheet and a few deals beat months of planning."],
            ["Expect the side door", "Our best idea (NILab) came from an experiment about something else."],
            ["Failure is data", "PayPal began as a PalmPilot app. The pivot was the experiment paying off."],
            ["Write it down", "Documenting results is what turns activity into learning."],
          ].map(([h, t], i) => (
            <div key={h} className="flex gap-8">
              <span className="slide-title text-highlight">{i + 1}</span>
              <div>
                <h3 className="slide-subtitle font-semibold">{h}</h3>
                <p className="slide-body mt-3 text-muted-foreground">{t}</p>
              </div>
            </div>
          ))}
        </div>
      </Frame>
    ),
  },
  {
    title: "Your turn",
    render: (n) => (
      <Frame n={n} grid>
        <div className="flex h-full flex-col justify-center">
          <Kicker>Your turn · 3 minutes with a neighbor</Kicker>
          <h2 className="slide-title mt-8 max-w-[1500px]">Pick a sport org you care about. Design one experiment you could run <span className="text-primary">next week</span> for under $100.</h2>
          <div className="mt-14 flex gap-6">
            {["What's your “what if?”", "What will you measure?", "What would surprise you?"].map((q) => (
              <span key={q} className="rounded-full bg-secondary px-8 py-4 slide-body">{q}</span>
            ))}
          </div>
        </div>
      </Frame>
    ),
  },
  {
    title: "Thank you",
    render: (n) => (
      <Frame n={n}>
        <div className="flex h-full flex-col items-start justify-center">
          <p className="slide-body-lg italic text-muted-foreground">“I haven't failed… I've just found 10,000 ways that will not work.” — Thomas Edison</p>
          <h2 className="slide-title-lg mt-12">Questions<span className="text-primary">?</span></h2>
          <p className="slide-body mt-12">Anjay Sakuru · Founder & CTO, CollegiateX</p>
        </div>
      </Frame>
    ),
  },
];

export const TOTAL = slides.length;
