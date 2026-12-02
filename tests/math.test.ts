import { describe, it, expect } from "vitest";
import { add } from "../src/math";

describe("MathTests", () => {
  it("BasicAddition", () => {
    expect(add(2, 3)).toBe(5);
  });

  it("NegativeNumbers", () => {
    expect(add(-4, 1)).toBe(-3);
  });

  it("ZeroIsNeutral", () => {
    expect(add(7, 0)).toBe(7);
  });
});
