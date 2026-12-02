import { useEffect, useRef, useState } from "react";
import type { SubmitEvent } from "react";
import SimulationPlayer from "../simulation/SimulationPlayer";
import QuestionPanel from "../questions/QuestionPanel";
import { parseArrayNumbers } from "../../learning/arrayLesson";
import type {
  ActivityMode,
  ArrayLessonDefinition,
  ArrayStep,
} from "../../learning/arrayLesson";
import { checkAnswer } from "../../learning/questions";
import type { CheckedAnswer, PracticeQuestion } from "../../learning/questions";

function TraceView({
  step,
  target,
  resolvedLabel,
  sorting,
  demonstration,
}: {
  step: ArrayStep;
  target?: number;
  resolvedLabel: string;
  sorting: boolean;
  demonstration: boolean;
}) {
  const row = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const list = row.current;
    if (!sorting || !list) return;
    const cells = list.querySelectorAll<HTMLElement>('[data-active="true"]');
    if (!cells.length) return;
    const bounds = list.getBoundingClientRect();
    const first = cells[0].getBoundingClientRect();
    const last = cells[cells.length - 1].getBoundingClientRect();
    const distance =
      first.left < bounds.left
        ? first.left - bounds.left
        : last.right > bounds.right
          ? last.right - bounds.right
          : 0;
    if (distance) list.scrollBy({ left: distance, behavior: "instant" });
  }, [step, sorting]);
  const min = Math.min(...step.values);
  const max = Math.max(...step.values);
  const extent = max - min;
  const normalized = (value: number) => {
    if (!Number.isFinite(extent))
      return (value / 2 - min / 2) / (max / 2 - min / 2);
    return extent === 0 ? 0.5 : (value - min) / extent;
  };
  return (
    <div className={demonstration ? "real-world-scene" : "array-scene"}>
      <div className="trace-metrics">
        <span>
          Comparisons <strong>{step.comparisons}</strong>
        </span>
        {target !== undefined && (
          <span>
            Target <strong>{target}</strong>
          </span>
        )}
        <span className="state-badge">{step.operation}</span>
      </div>
      <ol
        ref={row}
        tabIndex={sorting ? 0 : undefined}
        className={`trace-values${sorting ? " sorting-values" : ""}`}
        aria-label={
          sorting
            ? "Values in their current order"
            : "Search values and indexes"
        }
      >
        {step.values.map((value, index) => {
          const active = step.active.includes(index);
          const resolved = step.resolved.includes(index);
          return (
            <li
              data-active={active}
              key={index}
              className={`${active ? "active-cell " : ""}${resolved ? "resolved-cell " : ""}${step.operation === "found" && active ? "found-cell" : ""}`}
            >
              <span className="cell-index">Index {index}</span>
              {sorting && (
                <span
                  className="value-bar"
                  style={{ height: `${35 + normalized(value) * 100}px` }}
                  aria-hidden="true"
                />
              )}
              {demonstration && !sorting && (
                <span className="parcel-art" aria-hidden="true" />
              )}
              <strong>{value}</strong>
              <small>
                {step.operation === "found" && active
                  ? "Found"
                  : active
                    ? sorting
                      ? "Compare pair"
                      : "Checking"
                    : resolved
                      ? resolvedLabel
                      : sorting
                        ? "Unsorted"
                        : "Unchecked"}
              </small>
            </li>
          );
        })}
      </ol>
      {sorting && (
        <p className="visual-note">
          Bar heights show relative values; the printed numbers are the exact
          values, including negatives and decimals. On narrow screens, scroll
          the row to see every value.
        </p>
      )}
    </div>
  );
}

function ManualPractice<S extends ArrayStep>({
  definition,
  mode,
}: {
  definition: ArrayLessonDefinition<S>;
  mode: ActivityMode;
}) {
  const hard = mode === "challenge";
  const first = hard ? definition.challenges[0] : definition.example;
  const [arrayText, setArrayText] = useState(first.values.join(", "));
  const [targetText, setTargetText] = useState(String(first.target ?? ""));
  const [preset, setPreset] = useState(0);
  const [run, setRun] = useState<{ steps: S[]; target?: number } | null>(null);
  const [answers, setAnswers] = useState<Record<string, CheckedAnswer>>({});
  const [version, setVersion] = useState(0);
  const [error, setError] = useState("");
  const id = `${definition.id}-${mode}`;
  const searching = definition.category === "Searching";
  function clearRun() {
    setRun(null);
    setAnswers({});
    setError("");
  }
  function start(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    clearRun();
    try {
      const values = parseArrayNumbers(arrayText, definition.maxValues);
      let target: number | undefined;
      if (searching) {
        if (!targetText.trim() || !Number.isFinite(Number(targetText)))
          throw new Error("Enter a finite target number.");
        target = Number(targetText);
      }
      setRun({ steps: definition.trace(values, target), target });
      setVersion((value) => value + 1);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Unable to start this activity.",
      );
    }
  }
  function nextPreset() {
    const next = (preset + 1) % definition.challenges.length;
    setPreset(next);
    setArrayText(definition.challenges[next].values.join(", "));
    setTargetText(String(definition.challenges[next].target ?? ""));
    clearRun();
  }
  function questionsAt(position: number) {
    return run
      ? definition.questions(run.steps[position], run.target, position, mode)
      : [];
  }
  function answer(question: PracticeQuestion, response: string) {
    setAnswers((current) => ({
      ...current,
      [question.id]: checkAnswer(question, response),
    }));
  }
  return (
    <section id={id} aria-labelledby={`${id}-heading`}>
      <p className="eyebrow">{hard ? "03 / Apply" : "02 / Practise"}</p>
      <h2 id={`${id}-heading`}>
        Simulation {hard ? "3 · Independent challenge" : "2 · Guided practice"}
      </h2>
      <p>
        {hard
          ? "Predict more than one part of the next decision. Use unfamiliar inputs, and explain the stopping condition through your answers."
          : "Choose your own numbers and make each decision yourself. Correct answers unlock the next step; feedback explains mistakes before you retry."}
      </p>
      {hard && (
        <div className="challenge-selector">
          <span>
            Example: {definition.challenges[preset].label}. You may edit these
            inputs.
          </span>
          <button type="button" onClick={nextPreset}>
            Try another challenge
          </button>
        </div>
      )}
      <form className="search-input" onSubmit={start} noValidate>
        <label htmlFor={`${id}-values`}>
          Numbers
          <input
            id={`${id}-values`}
            value={arrayText}
            aria-describedby={`${id}-help ${id}-error`}
            onChange={(event) => {
              setArrayText(event.target.value);
              clearRun();
            }}
          />
        </label>
        {searching && (
          <label htmlFor={`${id}-target`}>
            Target
            <input
              id={`${id}-target`}
              value={targetText}
              inputMode="decimal"
              aria-describedby={`${id}-error`}
              onChange={(event) => {
                setTargetText(event.target.value);
                clearRun();
              }}
            />
          </label>
        )}
        <button type="submit">Start {hard ? "challenge" : "practice"}</button>
      </form>
      <p id={`${id}-help`}>
        Enter up to {definition.maxValues} finite numbers separated by commas.
        Negative values, decimals and duplicates are allowed.{" "}
        {searching
          ? "The input can be unsorted and the target can be absent."
          : "The activity sorts in ascending order."}
      </p>
      <p id={`${id}-error`} role="alert">
        {error}
      </p>
      {run && (
        <SimulationPlayer
          key={version}
          id={id}
          stepCount={run.steps.length}
          canAdvance={(position) =>
            questionsAt(position).every((q) => answers[q.id]?.correct)
          }
          onRestart={() => setAnswers({})}
        >
          {(position, restartVersion) => {
            const step = run.steps[position];
            const questions = questionsAt(position);
            const ready = questions.every((q) => answers[q.id]?.correct);
            return (
              <>
                <TraceView
                  step={step}
                  target={run.target}
                  resolvedLabel={definition.resolvedLabel}
                  sorting={!searching}
                  demonstration={false}
                />
                <div
                  className="step-message"
                  role="status"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  <strong>{step.operation}</strong>
                  <p>
                    {ready
                      ? step.explanation
                      : "Look at the highlighted state and answer the questions before revealing the next decision."}
                  </p>
                </div>
                {questions.length > 0 && (
                  <QuestionPanel
                    key={`${position}-${restartVersion}`}
                    questions={questions}
                    answers={answers}
                    onCheck={answer}
                  />
                )}
                {position === run.steps.length - 1 && (
                  <p className="completion-message" role="status">
                    {hard ? "Challenge" : "Guided practice"} complete. Try
                    another input or restart to practise again.
                  </p>
                )}
              </>
            );
          }}
        </SimulationPlayer>
      )}
    </section>
  );
}

export default function ArrayLesson<S extends ArrayStep>({
  definition,
}: {
  definition: ArrayLessonDefinition<S>;
}) {
  const steps = definition.trace(
    definition.example.values,
    definition.example.target,
  );
  return (
    <article
      className={`algorithm-lesson ${definition.category.toLowerCase()}-lesson`}
    >
      <div className="lesson-intro">
        <p className="eyebrow">{definition.category} algorithms / Essential</p>
        <h1 tabIndex={-1}>{definition.title}</h1>
        <p>Watch it happen. Make the decisions. Try a harder problem.</p>
        <nav
          className="lesson-nav"
          aria-label={`${definition.title} lesson sections`}
        >
          <a href={`#${definition.id}-watch`}>01 Watch</a>
          <a href={`#${definition.id}-guided`}>02 Practise</a>
          <a href={`#${definition.id}-challenge`}>03 Apply</a>
        </nav>
      </div>
      <section>
        <h2>What is {definition.title.toLowerCase()}?</h2>
        {definition.introduction.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </section>
      <section
        id={`${definition.id}-watch`}
        aria-labelledby={`${definition.id}-watch-heading`}
      >
        <p className="eyebrow">01 / Watch</p>
        <h2 id={`${definition.id}-watch-heading`}>
          Simulation 1 · A real-world example
        </h2>
        <p>{definition.realWorld}</p>
        <p>
          The demonstration plays automatically unless reduced motion is
          enabled. You can pause, review steps or change speed.
        </p>
        <SimulationPlayer
          id={`${definition.id}-demo`}
          automatic
          stepCount={steps.length}
        >
          {(position) => (
            <>
              <TraceView
                step={steps[position]}
                target={definition.example.target}
                resolvedLabel={definition.resolvedLabel}
                sorting={definition.category === "Sorting"}
                demonstration
              />
              <div
                className="step-message"
                role="status"
                aria-live="polite"
                aria-atomic="true"
              >
                <p>{steps[position].explanation}</p>
              </div>
            </>
          )}
        </SimulationPlayer>
      </section>
      <section className="reading-panel">
        <h2>From watching to doing</h2>
        {definition.beforePractice.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </section>
      <ManualPractice definition={definition} mode="guided" />
      <section className="reading-panel">
        <h2>Think about the work involved</h2>
        {definition.beforeChallenge.map((text) => (
          <p key={text}>{text}</p>
        ))}
        <dl className="complexity-grid">
          <div>
            <dt>Best-case time</dt>
            <dd>{definition.complexity.best}</dd>
          </div>
          <div>
            <dt>Worst-case time</dt>
            <dd>{definition.complexity.worst}</dd>
          </div>
          <div>
            <dt>Algorithm space</dt>
            <dd>{definition.complexity.space}</dd>
          </div>
        </dl>
        <p className="implementation-note">{definition.complexity.recording}</p>
      </section>
      <ManualPractice definition={definition} mode="challenge" />
      <section>
        <h2>Check your understanding</h2>
        <ul className="objectives">
          {definition.objectives.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
        <p>
          These are practice activities. Graded quizzes, saved progress and
          seven-day revision are planned separately.
        </p>
        <a
          href={`#/${definition.category === "Searching" ? "searching" : "sorting"}`}
        >
          Explore {definition.category.toLowerCase()} algorithms →
        </a>
      </section>
    </article>
  );
}
