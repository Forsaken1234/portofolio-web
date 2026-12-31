import { useState, type PointerEvent } from "react";

// Invented spending, and a straight-line trend instead of JIFT's neural network.
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const START = [2600, 2900, 2700, 3100, 3000, 3300];
const MAX = 6000;
const INCOME = 4500;
const LIMIT = INCOME * 0.8; // JIFT flags a period above 80% of income.
const money = (n: number) => `$${n.toLocaleString("en-US")}`;

function estimate(values: number[]) {
  const n = values.length;
  const midX = (n - 1) / 2;
  const mean = values.reduce((a, b) => a + b, 0) / n;
  let up = 0;
  let down = 0;
  values.forEach((v, x) => {
    up += (x - midX) * (v - mean);
    down += (x - midX) ** 2;
  });
  const next = mean + (up / down) * (n - midX);
  return Math.min(MAX, Math.max(0, Math.round(next / 100) * 100));
}

export default function Forecast() {
  const [values, setValues] = useState(START);
  const next = estimate(values);
  const high = MONTHS.filter((_, i) => values[i] > LIMIT);

  const set = (i: number, v: number) => setValues((all) => all.map((old, k) => (k === i ? v : old)));
  // The whole bar can be dragged. iPhones only let a range input move by its handle, which is hidden here.
  const drag = (i: number) => (e: PointerEvent<HTMLDivElement>) => {
    if (e.type === "pointerdown") e.currentTarget.setPointerCapture(e.pointerId);
    else if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const box = e.currentTarget.getBoundingClientRect();
    const part = Math.min(1, Math.max(0, (box.bottom - e.clientY) / box.height));
    set(i, Math.round((part * MAX) / 100) * 100);
  };

  return (
    <div className="play">
      <h3>Drag a month up or down</h3>
      <div className="bars">
        {MONTHS.map((m, i) => (
          <div key={m} className={high.includes(m) ? "bar high" : "bar"}>
            <div className="track drag" onPointerDown={drag(i)} onPointerMove={drag(i)}>
              <i style={{ height: `${(values[i] / MAX) * 100}%` }} />
              <input
                type="range" min={0} max={MAX} step={100} value={values[i]}
                aria-label={`${m} spending`} aria-valuetext={money(values[i])}
                onChange={(e) => set(i, Number(e.target.value))}
              />
            </div>
            <span>{m}</span>
          </div>
        ))}
        <div className="bar next-month">
          <div className="track"><i style={{ height: `${(next / MAX) * 100}%` }} /></div>
          <span>Jul</span>
        </div>
      </div>
      <p className="sum" role="status"><strong>July may cost about {money(next)}.</strong>{" "}
        {high.length > 0 ? `Over 80% of income: ${high.join(", ")}.` : "No month went over 80% of income."}
      </p>
      <p className="small">Invented numbers, with income set at {money(INCOME)} a month. This uses a simple trend line; JIFT trains small neural networks.</p>
    </div>
  );
}
