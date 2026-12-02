import type { PracticeQuestion } from "./questions";

export interface ArrayStep {
  values: number[];
  active: number[];
  resolved: number[];
  operation: string;
  explanation: string;
  comparisons: number;
}

export type ActivityMode = "guided" | "challenge";

export interface LessonExample {
  label: string;
  values: number[];
  target?: number;
}

export interface ArrayLessonDefinition<S extends ArrayStep> {
  id: string;
  title: string;
  category: "Searching" | "Sorting";
  introduction: string[];
  realWorld: string;
  example: LessonExample;
  challenges: LessonExample[];
  beforePractice: string[];
  beforeChallenge: string[];
  objectives: string[];
  complexity: { best: string; worst: string; space: string; recording: string };
  maxValues: number;
  resolvedLabel: string;
  trace: (values: number[], target?: number) => S[];
  questions: (
    step: S,
    target: number | undefined,
    position: number,
    mode: ActivityMode,
  ) => PracticeQuestion[];
}

export function parseArrayNumbers(text: string, limit: number) {
  const entries = text.split(",").map((value) => value.trim());
  if (entries.some((value) => value === ""))
    throw new Error(
      "Enter numbers separated by commas, without empty entries.",
    );
  if (entries.length > limit)
    throw new Error(
      `Use up to ${limit} numbers to keep the simulation readable.`,
    );
  const values = entries.map(Number);
  if (values.some((value) => !Number.isFinite(value)))
    throw new Error("Every value must be a finite number.");
  return values;
}

export function numberQuestion(
  id: string,
  prompt: string,
  answer: number,
  explanation: string,
  integerOnly = true,
): PracticeQuestion {
  return {
    id,
    prompt,
    kind: "number",
    answer: String(answer),
    explanation,
    integerOnly,
  };
}

export function choiceQuestion(
  id: string,
  prompt: string,
  answer: string,
  choices: { value: string; label: string }[],
  explanation: string,
): PracticeQuestion {
  return { id, prompt, kind: "choice", answer, choices, explanation };
}
