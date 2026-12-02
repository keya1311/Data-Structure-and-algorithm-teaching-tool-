import { choiceQuestion, numberQuestion } from "../../../learning/arrayLesson";
import type { ActivityMode } from "../../../learning/arrayLesson";
import type { PracticeQuestion } from "../../../learning/questions";
import type { BubbleSortStep } from "./bubbleSort";

export function bubbleSortQuestions(
  step: BubbleSortStep,
  position: number,
  mode: ActivityMode,
): PracticeQuestion[] {
  const id = `bubble-${mode}-${position}`;
  if (step.operation === "initialise" && mode === "challenge")
    return [
      numberQuestion(
        `${id}-worst`,
        "For n values, what is the maximum number of comparisons here? Enter the number for this array.",
        (step.values.length * (step.values.length - 1)) / 2,
        "The worst-case pass lengths are n−1, n−2, …, 1, totalling n(n−1)/2.",
      ),
    ];
  if (step.operation === "compare") {
    const swap = step.values[step.left] > step.values[step.left + 1];
    const questions = [
      choiceQuestion(
        `${id}-swap`,
        "Should these two neighbours be swapped?",
        swap ? "yes" : "no",
        [
          { value: "yes", label: "Yes: swap the neighbours" },
          { value: "no", label: "No: keep their order" },
        ],
        swap
          ? "The left value is greater, so swapping puts this pair in ascending order."
          : "The pair is already in ascending order. Equal values also keep their original order.",
      ),
    ];
    if (mode === "challenge")
      questions.push(
        numberQuestion(
          `${id}-right`,
          "What VALUE will occupy the right-hand position after this decision?",
          Math.max(step.values[step.left], step.values[step.left + 1]),
          "The larger of the two values ends on the right; an equal pair stays unchanged.",
          false,
        ),
      );
    return questions;
  }
  if (step.operation === "pass" && mode === "challenge")
    return [
      numberQuestion(
        `${id}-settled`,
        "Which INDEX has just reached its final position?",
        step.end + 1,
        `The largest value in that pass reached index ${step.end + 1}.`,
      ),
      choiceQuestion(
        `${id}-continue`,
        "Does another pass need to run?",
        step.swappedInPass && step.end > 0 ? "continue" : "stop",
        [
          {
            value: "continue",
            label: "Continue through the remaining unsorted range",
          },
          {
            value: "stop",
            label: "Stop: no swaps occurred, or at most one value remains",
          },
        ],
        !step.swappedInPass
          ? "A complete pass without swaps proves the remaining range was ordered."
          : step.end > 0
            ? "A shorter unsorted range remains, and the previous pass made swaps."
            : "Only one value remains outside the sorted suffix; it is also in its final position.",
      ),
    ];
  return [];
}
