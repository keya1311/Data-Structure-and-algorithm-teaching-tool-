import { describe, expect, it } from "vitest";
import { bubbleSort } from "./bubbleSort";
import { bubbleSortQuestions } from "./bubbleSortQuestions";
import { checkAnswer } from "../../../learning/questions";
import { parseArrayNumbers } from "../../../learning/arrayLesson";

const last = <T>(values: T[]) => values[values.length - 1];

describe("bubble sort trace", () => {
  it("sorts reversed values without changing the input or old snapshots", () => {
    const input = [4, 3, 2, 1];
    const steps = bubbleSort(input);
    expect(last(steps)).toMatchObject({
      operation: "done",
      values: [1, 2, 3, 4],
      comparisons: 6,
      swaps: 6,
    });
    expect(input).toEqual([4, 3, 2, 1]);
    expect(steps[0].values).toEqual(input);
    expect(steps[0].values).not.toBe(input);
    expect(last(steps).resolved).toEqual([0, 1, 2, 3]);
  });
  it("stops after one no-swap pass on ordered input", () => {
    const result = last(bubbleSort([-2, 0, 0, 4, 8]));
    expect(result).toMatchObject({ comparisons: 4, swaps: 0, pass: 1 });
  });
  it("handles empty and singleton arrays without comparisons", () => {
    for (const values of [[], [5]]) {
      expect(last(bubbleSort(values))).toMatchObject({
        values,
        operation: "done",
        comparisons: 0,
        swaps: 0,
      });
    }
  });
  it("matches numerical sorting across generated arrays and only swaps inverted neighbours", () => {
    for (let code = 0; code < 243; code += 1) {
      const values = Array.from(
        { length: 5 },
        (_, i) => (Math.floor(code / 3 ** i) % 3) - 1,
      );
      const steps = bubbleSort(values);
      expect(last(steps).values).toEqual([...values].sort((a, b) => a - b));
      expect(last(steps).comparisons).toBeLessThanOrEqual(10);
      for (let i = 1; i < steps.length; i += 1) {
        const step = steps[i];
        if (step.operation === "swap") {
          const before = steps[i - 1];
          expect(before.operation).toBe("compare");
          expect(before.values[step.left]).toBeGreaterThan(
            before.values[step.left + 1],
          );
          expect(step.values[step.left]).toBe(before.values[step.left + 1]);
          expect(step.values[step.left + 1]).toBe(before.values[step.left]);
        }
        if (step.operation === "compare") {
          expect(step.left).toBeGreaterThanOrEqual(0);
          expect(step.left + 1).toBeLessThan(step.values.length);
        }
        for (const index of step.resolved)
          expect(step.values[index]).toBe(
            [...values].sort((a, b) => a - b)[index],
          );
      }
    }
  });
  it("sorts negative decimal values and never swaps equal neighbours", () => {
    expect(last(bubbleSort([2.5, -1, 2.5, 0, -3])).values).toEqual([
      -3, -1, 0, 2.5, 2.5,
    ]);
    expect(last(bubbleSort([2, 2, 2])).swaps).toBe(0);
  });
  it("rejects non-finite values", () => {
    for (const value of [NaN, Infinity, -Infinity])
      expect(() => bubbleSort([value])).toThrow("finite");
  });
});

describe("bubble sort questions and shared inputs", () => {
  it("predicts swaps and accepts decimal values rather than just integer indexes", () => {
    const step = bubbleSort([2.5, -1])[1];
    const questions = bubbleSortQuestions(step, 1, "challenge");
    expect(questions.map((q) => q.answer)).toEqual(["yes", "2.5"]);
    expect(checkAnswer(questions[1], "2.5").correct).toBe(true);
    expect(checkAnswer(questions[1], "NaN").correct).toBe(false);
    expect(checkAnswer(questions[1], "").correct).toBe(false);
  });
  it("asks to stop after a no-swap pass and at the last remaining value", () => {
    for (const values of [
      [1, 2, 3],
      [2, 1],
    ]) {
      const step = bubbleSort(values).find(
        (step) => step.operation === "pass",
      )!;
      expect(bubbleSortQuestions(step, 3, "challenge").at(-1)?.answer).toBe(
        "stop",
      );
    }
    const step = bubbleSort([3, 2, 1]).find(
      (step) => step.operation === "pass",
    )!;
    expect(bubbleSortQuestions(step, 6, "challenge").at(-1)?.answer).toBe(
      "continue",
    );
  });
  it("checks the worst-case count and preserves guided simplicity", () => {
    const steps = bubbleSort([3, 1, 2]);
    expect(bubbleSortQuestions(steps[0], 0, "challenge")[0].answer).toBe("3");
    expect(bubbleSortQuestions(steps[1], 1, "guided")).toHaveLength(1);
    expect(
      bubbleSortQuestions(last(steps), steps.length - 1, "guided"),
    ).toEqual([]);
  });
  it("parses finite lists while enforcing the chosen UI limit", () => {
    expect(parseArrayNumbers(" -2, 0, 1.5, 1.5 ", 12)).toEqual([
      -2, 0, 1.5, 1.5,
    ]);
    for (const text of [
      "",
      "1,",
      "1,,2",
      "abc",
      "Infinity",
      Array(13).fill("1").join(","),
    ])
      expect(() => parseArrayNumbers(text, 12)).toThrow();
  });
});
