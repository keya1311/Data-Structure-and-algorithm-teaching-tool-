import type { ArrayStep } from "../../../learning/arrayLesson";

export interface LinearSearchStep extends ArrayStep {
  operation: "initialise" | "compare" | "advance" | "found" | "not-found";
  index: number;
}

export function linearSearch(
  values: number[],
  target: number,
): LinearSearchStep[] {
  if (
    !Number.isFinite(target) ||
    values.some((value) => !Number.isFinite(value))
  ) {
    throw new Error("The target and every array value must be finite numbers.");
  }
  const steps: LinearSearchStep[] = [];
  let comparisons = 0;
  const record = (
    operation: LinearSearchStep["operation"],
    index: number,
    explanation: string,
  ) => {
    steps.push({
      operation,
      index,
      values: [...values],
      comparisons,
      active: index < values.length ? [index] : [],
      resolved: Array.from(
        { length: Math.min(index, values.length) },
        (_, position) => position,
      ),
      explanation,
    });
  };
  record(
    "initialise",
    0,
    "Begin at index 0. No values have been checked yet; sorted order is not required.",
  );
  for (let index = 0; index < values.length; index += 1) {
    comparisons += 1;
    record(
      "compare",
      index,
      `Compare ${values[index]} at index ${index} with the target ${target}.`,
    );
    if (values[index] === target) {
      record(
        "found",
        index,
        `Found ${target} at index ${index} after ${comparisons} comparison${comparisons === 1 ? "" : "s"}. Stop at the first match.`,
      );
      return steps;
    }
    record(
      "advance",
      index + 1,
      `${values[index]} does not match ${target}. Move to index ${index + 1}${index + 1 === values.length ? ", just beyond the last element" : ""}.`,
    );
  }
  record(
    "not-found",
    values.length,
    `All ${values.length} values were checked. The target ${target} is absent.`,
  );
  return steps;
}
