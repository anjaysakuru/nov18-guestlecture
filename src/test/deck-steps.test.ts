import { describe, expect, it } from "vitest";
import { advance, slides, TOTAL } from "@/slides/deck";

describe("deck step navigation", () => {
  it("advances through steps before moving to the next slide", () => {
    expect(advance(3, 0, 1)).toEqual({ slide: 3, step: 1 });
    expect(advance(3, 3, 1)).toEqual({ slide: 4, step: 0 });
  });
  it("going back from a slide's first step lands on the previous slide's last step", () => {
    expect(advance(4, 0, -1)).toEqual({ slide: 3, step: 3 });
  });
  it("every slide has a ball position for each step", () => {
    for (const s of slides) expect(s.balls.length).toBe(s.steps);
    expect(TOTAL).toBe(11);
  });
  it("places the management, leadership, and communication slide before the activity", () => {
    expect(slides[7]?.title).toBe("Lessons");
    expect(slides[8]?.title).toBe("The Founder's Toolkit");
    expect(slides[9]?.title).toBe("Your turn");
    expect(advance(8, 4, 1)).toEqual({ slide: 9, step: 0 });
  });
  it("keeps the experiment ball visible on each toolkit reveal", () => {
    for (const step of slides[8]!.balls.slice(1)) {
      expect(step[0]?.hidden).not.toBe(true);
    }
  });
});
