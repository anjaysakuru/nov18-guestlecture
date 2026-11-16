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
    expect(TOTAL).toBe(10);
  });
});
