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
  it("reveals the George Box quote after the experiment takeaway", () => {
    expect(slides[1]?.steps).toBe(3);
    const takeawayBall = slides[1]!.balls[1]![0]!;
    expect(takeawayBall.x + takeawayBall.s / 2).toBeLessThan(120);
    const georgeBall = slides[1]!.balls[2]![0]!;
    expect(georgeBall.x + georgeBall.s / 2).toBeLessThan(1800);
    expect(georgeBall.x + georgeBall.s / 2).toBeGreaterThan(1740);
  });
  it("uses one traveling ball across the three experiment tiles", () => {
    expect(slides[2]!.balls.every((step) => step.length === 1)).toBe(true);
  });
  it("keeps the lesson balls to the left of their numbers", () => {
    const numberX = [120, 1010, 120, 1010];
    slides[7]!.balls.slice(1).forEach((step, i) => {
      expect(step[0]!.x + step[0]!.s / 2).toBeLessThan(numberX[i]!);
    });
  });
  it("places the activity balls to the right of each phrase inside its tile", () => {
    const tileRight = [664, 1232, 1800];
    slides[9]!.balls.slice(1).forEach((step, i) => {
      const ball = step[0]!;
      const rightGap = tileRight[i]! - (ball.x + ball.s / 2);
      expect(rightGap).toBeGreaterThan(0);
      expect(rightGap).toBeLessThan(40);
    });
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
