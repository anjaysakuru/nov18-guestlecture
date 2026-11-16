import type { Ball, BallStep } from "./deck";

const BASE = 200;

function One({ b, fallback }: { b: Ball | undefined; fallback: Ball }) {
  const p = b ?? { ...fallback, hidden: true };
  return (
    <div
      className={`xp-ball ${p.dim ? "xp-ball-dim" : ""} ${p.hidden ? "xp-ball-hidden" : ""}`}
      style={{ transform: `translate(${p.x - BASE / 2}px, ${p.y - BASE / 2}px) scale(${p.s / BASE})` }}
      aria-hidden
    >
      <svg viewBox="0 0 100 100" className="h-full w-full">
        <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <path d="M50 2 V98" />
          <path d="M2 50 H98" />
          <path d="M16 16 C34 34 34 66 16 84" />
          <path d="M84 16 C66 34 66 66 84 84" />
        </g>
      </svg>
    </div>
  );
}

/** The signature glowing ball; lives in slide space and glides between per-step positions. */
export function ExperimentBall({ step }: { step: BallStep }) {
  const main = step[0];
  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      <One b={step[2]} fallback={main} />
      <One b={step[1]} fallback={main} />
      <One b={main} fallback={main} />
    </div>
  );
}
