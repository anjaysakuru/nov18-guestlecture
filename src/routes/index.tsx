import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { advance, slides, TOTAL } from "@/slides/deck";
import { ExperimentBall } from "@/slides/ExperimentBall";

type Search = { slide?: number | undefined; step?: number | undefined; print?: boolean | undefined };

export const Route = createFileRoute("/")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    slide: s["slide"] ? Math.min(Math.max(Number(s["slide"]) || 1, 1), TOTAL) : undefined,
    step: s["step"] !== undefined ? Math.max(Number(s["step"]) || 0, 0) : undefined,
    print: s["print"] !== undefined ? true : undefined,
  }),
  head: () => ({
    meta: [
      { title: "The World Is Your Lab — Experimenting Guest Lecture" },
      { name: "description", content: "Guest lecture deck on experimenting as a discovery skill, with stories from building CollegiateX." },
      { property: "og:title", content: "The World Is Your Lab — Experimenting Guest Lecture" },
      { property: "og:description", content: "Experimenting as a discovery skill — notes from building an NIL marketplace." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Deck,
});

function useScale(ref: React.RefObject<HTMLDivElement | null>) {
  const [scale, setScale] = useState(0.2);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(Math.min(el.clientWidth / 1920, el.clientHeight / 1080)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return scale;
}

function Deck() {
  const { slide = 1, step: rawStep = 0, print } = Route.useSearch();
  const navigate = useNavigate({ from: "/" });
  const box = useRef<HTMLDivElement>(null);
  const scale = useScale(box);
  const idx = slide - 1;
  const current = slides[idx]!;
  const step = Math.min(rawStep, current.steps - 1);

  const go = useCallback(
    (d: 1 | -1) => {
      const next = advance(slide, step, d);
      if (next.slide !== slide || next.step !== step) navigate({ search: next, replace: true });
    },
    [slide, step, navigate],
  );

  useEffect(() => {
    if (print) {
      const t = setTimeout(() => window.print(), 1200);
      return () => clearTimeout(t);
    }
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowRight", " ", "PageDown", "Enter"].includes(e.key)) { e.preventDefault(); go(1); }
      if (["ArrowLeft", "PageUp", "Backspace"].includes(e.key)) { e.preventDefault(); go(-1); }
      if (e.key === "f" || e.key === "F5") { e.preventDefault(); document.documentElement.requestFullscreen?.(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, print]);

  useEffect(() => {
    document.title = `${slide}/${TOTAL} — ${current.title}`;
  }, [slide, current]);

  const touchX = useRef<number | null>(null);

  if (print) {
    return (
      <div>
        {slides.map((s, i) => (
          <div key={i} className="print-slide relative">
            {s.render(i + 1, s.steps - 1)}
            <ExperimentBall step={s.balls[s.steps - 1]!} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex h-dvh flex-col bg-ink">
      <div
        ref={box}
        className="relative flex-1 touch-pan-y overflow-hidden select-none"
        onClick={(e) => go(e.clientX > window.innerWidth / 3 ? 1 : -1)}
        onTouchStart={(e) => (touchX.current = e.touches[0]?.clientX ?? null)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = (e.changedTouches[0]?.clientX ?? touchX.current) - touchX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        <div
          className="absolute left-1/2 top-1/2 overflow-hidden"
          style={{ width: 1920, height: 1080, marginLeft: -960, marginTop: -540, transform: `scale(${scale})` }}
        >
          <div key={slide} className="slide-enter">{current.render(slide, step)}</div>
          <ExperimentBall step={current.balls[step]!} />
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-border bg-background px-4 py-2 text-sm text-muted-foreground">
        <div className="flex gap-1">
          <button className="rounded px-3 py-1 hover:bg-secondary" onClick={() => go(-1)} aria-label="Previous step">←</button>
          <button className="rounded px-3 py-1 hover:bg-secondary" onClick={() => go(1)} aria-label="Next step">→</button>
        </div>
        <div className="flex items-center gap-3">
          <span>{slide} / {TOTAL}</span>
          {current.steps > 1 && (
            <span className="flex gap-1" aria-label={`Step ${step + 1} of ${current.steps}`}>
              {Array.from({ length: current.steps }, (_, i) => (
                <span key={i} className={`h-1.5 w-1.5 rounded-full ${i <= step ? "bg-primary" : "bg-secondary"}`} />
              ))}
            </span>
          )}
        </div>
        <div className="flex gap-1">
          <button className="rounded px-3 py-1 hover:bg-secondary" onClick={() => document.documentElement.requestFullscreen?.()}>Present</button>
          <a className="rounded px-3 py-1 hover:bg-secondary" href="/?print" target="_blank" rel="noreferrer">Export PDF</a>
        </div>
      </div>
    </div>
  );
}
