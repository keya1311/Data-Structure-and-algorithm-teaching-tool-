import { describe, expect, it } from "vitest";
import { linearSearch } from "./linearSearch";
import { linearSearchQuestions } from "./linearSearchQuestions";
import { checkAnswer } from "../../../learning/questions";

const last = <T>(values: T[]) => values[values.length - 1];

describe("linear search traces", () => {
  it("checks unsorted values in order and stops at the first matching index", () => {
    const steps = linearSearch([7, 3, 9, 9, 1], 9);
    expect(
      steps
        .filter((step) => step.operation === "compare")
        .map((step) => step.index),
    ).toEqual([0, 1, 2]);
    expect(last(steps)).toMatchObject({
      operation: "found",
      index: 2,
      comparisons: 3,
    });
  });
  it("handles empty, singleton, negative, decimal and absent targets", () => {
    expect(last(linearSearch([], 2))).toMatchObject({
      operation: "not-found",
      comparisons: 0,
      active: [],
    });
    expect(last(linearSearch([0], 0))).toMatchObject({
      operation: "found",
      index: 0,
    });
    expect(last(linearSearch([-1.5, 0, 4], -1.5))).toMatchObject({
      operation: "found",
      index: 0,
    });
    expect(last(linearSearch([8, 2, 4], 9))).toMatchObject({
      operation: "not-found",
      index: 3,
      comparisons: 3,
      active: [],
    });
  });
  it("preserves inputs and independent recorded arrays", () => {
    const input = [3, 2, 1];
    const steps = linearSearch(input, 1);
    expect(input).toEqual([3, 2, 1]);
    steps[0].values[0] = 100;
    expect(input[0]).toBe(3);
    expect(steps[1].values[0]).toBe(3);
  });
  it("matches indexOf across a range of inputs and counts only comparisons", () => {
    for (let code = 0; code < 81; code += 1) {
      const values = Array.from(
        { length: 4 },
        (_, i) => (Math.floor(code / 3 ** i) % 3) - 1,
      );
      for (const target of [-2, -1, 0, 1, 2]) {
        const result = last(linearSearch(values, target));
        const index = values.indexOf(target);
        expect(result.operation).toBe(index < 0 ? "not-found" : "found");
        expect(result.index).toBe(index < 0 ? values.length : index);
        expect(result.comparisons).toBe(index < 0 ? values.length : index + 1);
      }
    }
  });
  it("rejects non-finite values and targets", () => {
    for (const value of [NaN, Infinity, -Infinity]) {
      expect(() => linearSearch([value], 1)).toThrow("finite");
      expect(() => linearSearch([1], value)).toThrow("finite");
    }
  });
});

describe("linear search practice", () => {
  it("asks for a next index, including the array length after a final mismatch", () => {
    const step = linearSearch([7], 2).find(
      (step) => step.operation === "compare",
    )!;
    const questions = linearSearchQuestions(step, 2, 1, "guided");
    expect(questions.map((q) => q.answer)).toEqual(["next", "1"]);
    expect(checkAnswer(questions[1], "7").correct).toBe(false);
    expect(checkAnswer(questions[1], "1").correct).toBe(true);
  });
  it("adds worst-case and remaining-value questions and stops at equality", () => {
    const steps = linearSearch([2, 9, 2], 2);
    expect(linearSearchQuestions(steps[0], 2, 0, "challenge")[0].answer).toBe(
      "3",
    );
    expect(
      linearSearchQuestions(steps[1], 2, 1, "challenge").map((q) => q.answer),
    ).toEqual(["stop", "0", "2"]);
    expect(linearSearchQuestions(last(steps), 2, 2, "challenge")).toEqual([]);
  });
});
