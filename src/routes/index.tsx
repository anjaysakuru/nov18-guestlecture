import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { slides, TOTAL } from "@/slides/deck";

type Search = { slide?: number | undefined; print?: boolean | undefined };

export const Route = createFileRoute("/")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    slide: s['slide'] ? Math.min(Math.max(Number(s['slide']) || 1, 1), TOTAL) : undefined,
    print: s['print'] !== undefined ? true : undefined,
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
  const { slide = 1, print } = Route.useSearch();
  const navigate = useNavigate({ from: "/" });
  const box = useRef<HTMLDivElement>(null);
  const scale = useScale(box);
  const idx = slide - 1;

  const go = useCallback(
    (d: number) => {
      const next = Math.min(Math.max(slide + d, 1), TOTAL);
      if (next !== slide) navigate({ search: { slide: next }, replace: true });
    },
    [slide, navigate],
  );

  useEffect(() => {
    if (print) {
      const t = setTimeout(() => window.print(), 800);
      return () => clearTimeout(t);
    }
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowRight", " ", "PageDown"].includes(e.key)) { e.preventDefault(); go(1); }
      if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); go(-1); }
      if (e.key === "f" || e.key === "F5") { e.preventDefault(); document.documentElement.requestFullscreen?.(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, print]);

  useEffect(() => {
    document.title = `${slide}/${TOTAL} — ${slides[idx]?.title}`;
  }, [slide, idx]);

  const touchX = useRef<number | null>(null);

  if (print) {
    return (
      <div>
        {slides.map((s, i) => (
          <div key={i} className="print-slide">{s.render(i + 1)}</div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex h-dvh flex-col bg-ink">
      <div
        ref={box}
        className="relative flex-1 overflow-hidden"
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
          className="absolute left-1/2 top-1/2"
          style={{ width: 1920, height: 1080, marginLeft: -960, marginTop: -540, transform: `scale(${scale})` }}
        >
          {slides[idx]?.render(slide)}
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-border bg-background px-4 py-2 text-sm text-muted-foreground">
        <div className="flex gap-1">
          <button className="rounded px-3 py-1 hover:bg-secondary" onClick={() => go(-1)} aria-label="Previous slide">←</button>
          <button className="rounded px-3 py-1 hover:bg-secondary" onClick={() => go(1)} aria-label="Next slide">→</button>
        </div>
        <span>{slide} / {TOTAL}</span>
        <div className="flex gap-1">
          <button className="rounded px-3 py-1 hover:bg-secondary" onClick={() => document.documentElement.requestFullscreen?.()}>Present</button>
          <a className="rounded px-3 py-1 hover:bg-secondary" href="/?print" target="_blank" rel="noreferrer">Export PDF</a>
        </div>
      </div>
    </div>
  );
}
