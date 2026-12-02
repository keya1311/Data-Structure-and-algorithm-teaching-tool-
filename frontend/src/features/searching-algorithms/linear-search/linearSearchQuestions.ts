import { choiceQuestion, numberQuestion } from "../../../learning/arrayLesson";
import type { ActivityMode } from "../../../learning/arrayLesson";
import type { PracticeQuestion } from "../../../learning/questions";
import type { LinearSearchStep } from "./linearSearch";

export function linearSearchQuestions(
  step: LinearSearchStep,
  target: number,
  position: number,
  mode: ActivityMode,
): PracticeQuestion[] {
  const id = `linear-${mode}-${position}`;
  if (step.operation === "initialise" && mode === "challenge")
    return [
      numberQuestion(
        `${id}-worst`,
        "If the target is absent, how many comparisons will be needed?",
        step.values.length,
        "An unsuccessful linear search checks every value once.",
      ),
    ];
  if (step.operation !== "compare") return [];
  const match = step.values[step.index] === target;
  const questions = [
    choiceQuestion(
      `${id}-decision`,
      "What should happen after this comparison?",
      match ? "stop" : "next",
      [
        { value: "stop", label: "Stop: the target has been found" },
        { value: "next", label: "Move to the next index" },
        { value: "halve", label: "Discard half of the remaining values" },
      ],
      match
        ? "Equality ends the search at its first matching index."
        : "A mismatch eliminates only this value. Unsorted order does not let us discard half.",
    ),
  ];
  if (mode === "guided" || match)
    questions.push(
      numberQuestion(
        `${id}-index`,
        match
          ? "At which INDEX was the target found?"
          : "What INDEX should be checked next?",
        match ? step.index : step.index + 1,
        match
          ? `The match is at index ${step.index}; indexes and values are different.`
          : `Move from index ${step.index} to ${step.index + 1}. If this equals the array length, no values remain.`,
      ),
    );
  if (mode === "challenge")
    questions.push(
      numberQuestion(
        `${id}-remaining`,
        "How many values remain unchecked after this comparison?",
        step.values.length - step.index - 1,
        `There are ${step.values.length - step.index - 1} values after the current index. A match still stops immediately.`,
      ),
    );
  return questions;
}
