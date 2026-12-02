import { useEffect, useState } from "react";
import BinarySearchLesson from "./features/searching-algorithms/binary-search/BinarySearchLesson";
import LinearSearchLesson from "./features/searching-algorithms/linear-search/LinearSearchLesson";
import BubbleSortLesson from "./features/sorting-algorithms/bubble-sort/BubbleSortLesson";
import "./App.css";

function currentPage() {
  const hash = window.location.hash;
  if (["#book-demo", "#guided-practice", "#challenge-practice"].includes(hash))
    return "binary-search";
  for (const lesson of ["linear-search", "bubble-sort"]) {
    if (
      ["watch", "guided", "challenge"].some(
        (section) => hash === `#${lesson}-${section}`,
      )
    )
      return lesson;
  }
  return hash.startsWith("#/") ? hash.slice(2) || "home" : "home";
}

const searching = [
  {
    href: "linear-search",
    number: "01",
    title: "Linear search",
    description:
      "Check one item at a time. Start with unsorted parcels, then predict the next index.",
    tag: "Unsorted inputs · O(n)",
  },
  {
    href: "binary-search",
    number: "02",
    title: "Binary search",
    description:
      "Narrow the possibilities by half. Explore an alphabetical book and reason about boundaries.",
    tag: "Sorted inputs · O(log n)",
  },
];
const sorting = [
  {
    href: "bubble-sort",
    number: "01",
    title: "Bubble sort",
    description:
      "Compare neighbours, swap values and discover how a sorted suffix grows after each pass.",
    tag: "Adjacent swaps · O(n²)",
  },
];

function ModuleCards({ items }: { items: typeof searching }) {
  return (
    <div className="module-grid">
      {items.map((item) => (
        <a className="module-card" href={`#/${item.href}`} key={item.href}>
          <span className="module-number">{item.number}</span>
          <span className="card-tag">{item.tag}</span>
          <h2>{item.title}</h2>
          <p>{item.description}</p>
          <span className="card-link">
            Explore lesson <span aria-hidden="true">→</span>
          </span>
        </a>
      ))}
    </div>
  );
}

function App() {
  const [page, setPage] = useState(currentPage);
  useEffect(() => {
    const navigate = () => setPage(currentPage());
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);
  useEffect(() => {
    document.title = `${page === "binary-search" ? "Binary search" : page === "linear-search" ? "Linear search" : page === "bubble-sort" ? "Bubble sort" : page === "searching" ? "Searching algorithms" : page === "sorting" ? "Sorting algorithms" : "Learn data structures & algorithms"} | DSA Studio`;
    const heading = document.querySelector<HTMLElement>("main h1");
    heading?.focus({ preventScroll: true });
    if (window.location.hash.startsWith("#/"))
      window.scrollTo({ top: 0, behavior: "instant" });
  }, [page]);
  return (
    <div className="application">
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("main-content")?.focus();
        }}
      >
        Skip to content
      </a>
      <header className="site-header">
        <a className="brand" href="#/home">
          <span className="brand-mark" aria-hidden="true">
            [ ]
          </span>
          DSA<span>Studio</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#/home" aria-current={page === "home" ? "page" : undefined}>
            Home
          </a>
          <a
            href="#/searching"
            aria-current={
              page === "searching" || page.endsWith("search")
                ? "page"
                : undefined
            }
          >
            Searching
          </a>
          <a
            href="#/sorting"
            aria-current={
              page === "sorting" || page === "bubble-sort" ? "page" : undefined
            }
          >
            Sorting
          </a>
        </nav>
        <span className="prototype-label">Learning prototype</span>
      </header>
      <main id="main-content" tabIndex={-1}>
        {page === "binary-search" ? (
          <BinarySearchLesson />
        ) : page === "linear-search" ? (
          <LinearSearchLesson />
        ) : page === "bubble-sort" ? (
          <BubbleSortLesson />
        ) : page === "searching" ? (
          <>
            <div className="catalogue-heading">
              <p className="eyebrow">Learning modules / Searching</p>
              <h1 tabIndex={-1}>Find your way through the data.</h1>
              <p>
                Two approaches to one question: where is the value? Watch an
                example, practise the decisions, then test your reasoning.
              </p>
            </div>
            <ModuleCards items={searching} />
            <section className="comparison-panel">
              <h2>Which search fits the input?</h2>
              <div className="table-scroll">
                <table>
                  <caption>Linear and binary search at a glance</caption>
                  <thead>
                    <tr>
                      <th scope="col">Algorithm</th>
                      <th scope="col">Input order</th>
                      <th scope="col">Worst-case comparisons</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Linear search</th>
                      <td>Any order</td>
                      <td>O(n)</td>
                    </tr>
                    <tr>
                      <th scope="row">Binary search</th>
                      <td>Sorted</td>
                      <td>O(log n)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Binary search’s bound assumes the input is already sorted.
                Sorting and this tool’s validation/recording have additional
                costs.
              </p>
            </section>
          </>
        ) : page === "sorting" ? (
          <>
            <div className="catalogue-heading">
              <p className="eyebrow">Learning modules / Sorting</p>
              <h1 tabIndex={-1}>Turn a sequence into an order.</h1>
              <p>
                Start with bubble sort: see the swaps, predict each comparison
                and explain when the algorithm can stop.
              </p>
            </div>
            <ModuleCards items={sorting} />
            <section className="coming-next">
              <h2>Next in the sorting module</h2>
              <p>
                Selection and insertion sort are the next lessons to build,
                followed by merge sort, quicksort, heap sort, counting sort,
                radix sort and bucket sort. These are not available yet.
              </p>
            </section>
          </>
        ) : (
          <>
            <section className="home-hero">
              <div>
                <p className="eyebrow">
                  Understand the steps behind the answer
                </p>
                <h1 tabIndex={-1}>
                  Algorithms make sense
                  <br />
                  when you can <em>see them.</em>
                </h1>
                <p className="hero-description">
                  Explore the idea, watch it unfold and take control of the next
                  move. Learn searching and sorting through real examples and
                  hands-on practice.
                </p>
                <div className="hero-actions">
                  <a className="button-link" href="#/searching">
                    Explore searching <span aria-hidden="true">→</span>
                  </a>
                  <a className="secondary-link" href="#/sorting">
                    Start sorting →
                  </a>
                </div>
              </div>
              <div
                className="hero-illustration"
                aria-label="Illustration of values being arranged in ascending order"
              >
                <span className="illustration-label">
                  Small steps. Clearer thinking.
                </span>
                <div className="hero-bars" aria-hidden="true">
                  {[3, 1, 5, 2, 4].map((value) => (
                    <span
                      key={value}
                      style={{ height: `${55 + value * 22}px` }}
                    >
                      {value}
                    </span>
                  ))}
                </div>
                <span className="illustration-caption">
                  Compare · Predict · Understand
                </span>
              </div>
            </section>
            <section className="home-modules">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">Choose a learning module</p>
                  <h2>One idea, three ways to practise.</h2>
                </div>
                <p>No rush. Pause and replay every step.</p>
              </div>
              <div className="category-grid">
                <a className="category-card" href="#/searching">
                  <span className="category-symbol" aria-hidden="true">
                    ⌕
                  </span>
                  <span className="card-tag">2 lessons available</span>
                  <h2>Searching algorithms</h2>
                  <p>
                    Find a value by scanning a list or dividing a sorted range.
                  </p>
                  <span className="card-link">
                    Linear search · Binary search →
                  </span>
                </a>
                <a className="category-card" href="#/sorting">
                  <span className="category-symbol" aria-hidden="true">
                    ↕
                  </span>
                  <span className="card-tag">1 lesson available</span>
                  <h2>Sorting algorithms</h2>
                  <p>
                    Follow neighbouring comparisons and put values in order.
                  </p>
                  <span className="card-link">Bubble sort →</span>
                </a>
              </div>
            </section>
            <section
              className="learning-path"
              aria-label="How each lesson works"
            >
              {[
                ["01", "Watch", "A real-world example explains each decision."],
                [
                  "02",
                  "Practise",
                  "Choose inputs and answer questions as you go.",
                ],
                ["03", "Apply", "Predict more steps with less guidance."],
              ].map(([number, title, text]) => (
                <div key={number}>
                  <span>{number}</span>
                  <h2>{title}</h2>
                  <p>{text}</p>
                </div>
              ))}
            </section>
            <section className="coming-next">
              <h2>More learning, built step by step.</h2>
              <p>
                Data structures, final assessments, code views and saved
                progress are planned. The available lessons above are ready to
                explore.
              </p>
            </section>
          </>
        )}
      </main>
      <footer>
        <a className="brand" href="#/home">
          DSA Studio
        </a>
        <p>
          Learning takes practice. Pause, predict, and explain your next step.
        </p>
        <span>Explore at your own pace.</span>
      </footer>
    </div>
  );
}

export default App;
