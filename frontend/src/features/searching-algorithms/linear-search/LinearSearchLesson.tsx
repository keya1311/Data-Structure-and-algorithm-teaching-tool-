import ArrayLesson from "../../../components/lessons/ArrayLesson";
import type { ArrayLessonDefinition } from "../../../learning/arrayLesson";
import { linearSearch } from "./linearSearch";
import type { LinearSearchStep } from "./linearSearch";
import { linearSearchQuestions } from "./linearSearchQuestions";

const definition: ArrayLessonDefinition<LinearSearchStep> = {
  id: "linear-search",
  title: "Linear search",
  category: "Searching",
  introduction: [
    "Linear search checks one value at a time, from the beginning, until it finds the target or runs out of values. The list does not need to be sorted.",
    "After each mismatch, only that value is ruled out. If duplicates exist, this version returns the first matching index.",
  ],
  realWorld:
    "Imagine finding a parcel with order number 29 in an unsorted row of parcels. Inspect each label in order: 42, 17, 63, then 29. You cannot safely skip half the parcels because their labels are not ordered.",
  example: {
    label: "Find the parcel",
    values: [42, 17, 63, 29, 8],
    target: 29,
  },
  challenges: [
    {
      label: "The target is missing",
      values: [14, -3, 8, 21, 0, 11, 6],
      target: 9,
    },
    {
      label: "Duplicate targets: stop at the first",
      values: [7, 2, 7, 4, 7],
      target: 7,
    },
    {
      label: "Negative and decimal labels",
      values: [2.5, -4, 7.5, 0, -1.5],
      target: -1.5,
    },
  ],
  beforePractice: [
    "Array indexes start at zero. If index 2 does not match, index 3 is next; the next index is not the value stored there.",
    "At the last mismatch, the next index equals the array length. That marks the end of the scan, not a valid element to read.",
  ],
  beforeChallenge: [
    "The first value matching gives the best case: one comparison. A missing target or a first match at the end needs n comparisons.",
    "Linear search works on unsorted inputs. Binary search needs sorted input, but can halve the candidate range instead of checking each item.",
  ],
  complexity: {
    best: "O(1)",
    worst: "O(n)",
    space: "O(1)",
    recording:
      "The search loop uses constant auxiliary space. This teaching trace copies the array and checked-index lists for O(n) snapshots, so recording uses O(n²) time/space in the worst case. Validation also scans the input in O(n).",
  },
  objectives: [
    "Explain why sorted input is unnecessary.",
    "Distinguish an index from a stored value.",
    "Recognise the first match and an unsuccessful search.",
    "Compare O(n) scanning with binary search’s O(log n) comparisons.",
  ],
  maxValues: 31,
  resolvedLabel: "Checked",
  trace: (values, target) => {
    if (target === undefined)
      throw new Error("Choose a target before starting linear search.");
    return linearSearch(values, target);
  },
  questions: (step, target, position, mode) =>
    target === undefined
      ? []
      : linearSearchQuestions(step, target, position, mode),
};

export default function LinearSearchLesson() {
  return <ArrayLesson definition={definition} />;
}
