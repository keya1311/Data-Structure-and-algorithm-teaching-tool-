import ArrayLesson from "../../../components/lessons/ArrayLesson";
import type { ArrayLessonDefinition } from "../../../learning/arrayLesson";
import { bubbleSort } from "./bubbleSort";
import type { BubbleSortStep } from "./bubbleSort";
import { bubbleSortQuestions } from "./bubbleSortQuestions";

const definition: ArrayLessonDefinition<BubbleSortStep> = {
  id: "bubble-sort",
  title: "Bubble sort",
  category: "Sorting",
  introduction: [
    "Bubble sort repeatedly compares neighbouring values. If the left value is greater than the right, swap them. Each full pass carries the largest remaining value to the end of the unsorted range.",
    "This implementation shortens the next pass and stops early when a complete pass makes no swaps. Equal neighbours are not swapped, preserving their relative order.",
  ],
  realWorld:
    "Imagine arranging books from shortest to tallest on a shelf. Compare two neighbouring books and exchange them if the taller one is on the left. Keep moving right; the tallest remaining book reaches its final place at the end of that pass. The bars below stand for book heights.",
  example: { label: "Books on a shelf", values: [5, 2, 4, 1, 3] },
  challenges: [
    { label: "Reverse order: the most work", values: [6, 5, 4, 3, 2, 1] },
    { label: "Already sorted: stop early", values: [1, 2, 3, 4, 5] },
    { label: "Equal and decimal values", values: [2.5, -1, 2.5, 0, -3] },
  ],
  beforePractice: [
    "Swapping a pair does not finish the sort. Continue through the current pass until the largest remaining value reaches its final index.",
    "Green “Sorted” cells belong to a completed suffix and do not need comparing in the next pass. Highlighted cells identify the current pair.",
  ],
  beforeChallenge: [
    "In reverse order, pass lengths are n−1, n−2, …, 1. Their total is n(n−1)/2 comparisons, which grows quadratically.",
    "When the input is already sorted, one full pass makes no swaps and the algorithm stops: n−1 comparisons. The optimisation makes the best case linear.",
  ],
  complexity: {
    best: "O(n)",
    worst: "O(n²)",
    space: "O(1)",
    recording:
      "The standard in-place sort uses constant auxiliary space; this function first copies the input in O(n) space to preserve your original array. Recording O(n²) snapshots, each with an array and markers, uses O(n³) time/space in the worst case. Practice is capped at 12 values.",
  },
  objectives: [
    "Predict whether two neighbours should swap.",
    "Explain the sorted suffix at the end of each pass.",
    "Explain why a no-swap pass permits early stopping.",
    "Distinguish the O(n) best case from the O(n²) worst case.",
  ],
  maxValues: 12,
  resolvedLabel: "Sorted",
  trace: (values) => bubbleSort(values),
  questions: (step, _target, position, mode) =>
    bubbleSortQuestions(step, position, mode),
};

export default function BubbleSortLesson() {
  return <ArrayLesson definition={definition} />;
}
