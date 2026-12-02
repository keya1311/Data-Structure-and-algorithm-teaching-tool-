import type { ArrayStep } from "../../../learning/arrayLesson";

export interface BubbleSortStep extends ArrayStep {
  operation: "initialise" | "compare" | "swap" | "pass" | "done";
  left: number;
  end: number;
  pass: number;
  swaps: number;
  swappedInPass: boolean;
}

export function bubbleSort(input: number[]): BubbleSortStep[] {
  if (input.some((value) => !Number.isFinite(value)))
    throw new Error("Every array value must be a finite number.");
  const values = [...input];
  const steps: BubbleSortStep[] = [];
  let comparisons = 0;
  let swaps = 0;
  let swappedInPass = false;
  const record = (
    operation: BubbleSortStep["operation"],
    left: number,
    end: number,
    pass: number,
    explanation: string,
  ) => {
    steps.push({
      operation,
      left,
      end,
      pass,
      comparisons,
      swaps,
      swappedInPass,
      values: [...values],
      active:
        operation === "compare" || operation === "swap" ? [left, left + 1] : [],
      resolved:
        operation === "done"
          ? values.map((_, index) => index)
          : values.map((_, index) => index).filter((index) => index > end),
      explanation,
    });
  };
  record(
    "initialise",
    0,
    values.length - 1,
    0,
    "Compare neighbouring values from left to right. Swap them only if the left value is greater.",
  );
  for (let end = values.length - 1, pass = 1; end > 0; end -= 1, pass += 1) {
    swappedInPass = false;
    for (let left = 0; left < end; left += 1) {
      comparisons += 1;
      record(
        "compare",
        left,
        end,
        pass,
        `Compare ${values[left]} and ${values[left + 1]} at indexes ${left} and ${left + 1}.`,
      );
      if (values[left] > values[left + 1]) {
        [values[left], values[left + 1]] = [values[left + 1], values[left]];
        swappedInPass = true;
        swaps += 1;
        record(
          "swap",
          left,
          end,
          pass,
          `Swap the neighbours. The larger value moves one position to the right.`,
        );
      }
    }
    record(
      "pass",
      0,
      end - 1,
      pass,
      `Pass ${pass} ends. Index ${end} is in its final position.${swappedInPass ? " Continue through the shorter unsorted range." : " No swaps occurred: the entire array is sorted, so stop early."}`,
    );
    if (!swappedInPass) break;
  }
  record(
    "done",
    0,
    -1,
    steps.at(-1)?.pass ?? 0,
    `Sorted in ascending order using ${comparisons} comparisons and ${swaps} swaps. Equal values were never swapped with one another.`,
  );
  return steps;
}
