import { useState } from "react";

// Scores from the study notebooks: 40 test images in each case.
const TOTAL = 40;
const TESTS = [
  { name: "No attack", right: 33, what: "The network as first trained, on normal test images." },
  { name: "Changed images", right: 4, what: "The same network. Each test image was changed slightly, in the direction that raises the error most." },
  { name: "Poisoned training", right: 31, what: "A network trained with 10% extra images, all noisy and labelled as one family. The test images were normal." },
  { name: "Retrained", right: 28, what: "A network trained on normal and attacked images, scored on normal ones. That’s five fewer than the first network." },
];

export default function Results() {
  const [t, setT] = useState(TESTS[0]);
  return (
    <div className="results">
      <div className="choices" role="group" aria-label="Choose a test">
        {TESTS.map((x) => (
          <button key={x.name} aria-pressed={x === t} onClick={() => setT(x)}>{x.name}</button>
        ))}
      </div>
      <div className="score">
        <div className="squares" aria-hidden="true">
          {Array.from({ length: TOTAL }, (_, i) => <i key={i} className={i < t.right ? "right" : ""} />)}
        </div>
        <div role="status">
          <p className="right-count">{t.right} of {TOTAL} right</p>
          <p>{t.what}</p>
        </div>
      </div>
    </div>
  );
}
