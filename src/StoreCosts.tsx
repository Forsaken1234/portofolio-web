import { useState } from "react";

// Invented stores and numbers: labour cost as a percentage of sales, in tenths so the sums stay exact.
const TARGET = 300;
const MAX = 360;
const MOVED = 36;
const STORES = [
  { name: "Riverside", cost: 318 },
  { name: "Harbour", cost: 248 },
  { name: "Station", cost: 286 },
  { name: "Garden", cost: 291 },
];
const percent = (n: number) => `${(n / 10).toFixed(1)}%`;

type Answer = "moved" | "helping";
const RESULT: Record<Answer, string> = {
  moved: "Riverside met its target after all. The record was wrong, not the store.",
  helping: "The cost stays with Riverside. The number is the same, but now someone who knows has checked it.",
};

export default function StoreCosts() {
  const [marked, setMarked] = useState(false);
  const [answer, setAnswer] = useState<Answer | null>(null);
  const show = (m: boolean) => {
    setMarked(m);
    setAnswer(null);
  };

  return (
    <div className="play costs">
      <div className="switch" role="group" aria-label="How to show the report">
        <button aria-pressed={!marked} onClick={() => show(false)}>As reported</button>
        <button aria-pressed={marked} onClick={() => show(true)}>Gaps marked</button>
      </div>
      <h3>Riverside missed its target. Is Riverside the problem?</h3>
      <p className="small">Labour cost, as a share of sales</p>
      <div className="stores">
        {STORES.map(({ name, cost }) => {
          const now = answer !== "moved" ? cost : name === "Riverside" ? cost - MOVED : name === "Harbour" ? cost + MOVED : cost;
          const gap = marked && !answer && name === "Riverside";
          return (
            <div key={name} className="bar">
              <div className="track" aria-hidden="true">
                <i style={{ height: `${(now / MAX) * 100}%` }} />
                {gap && <b style={{ bottom: `${((now - MOVED) / MAX) * 100}%`, height: `${(MOVED / MAX) * 100}%` }} />}
                <hr style={{ bottom: `${(TARGET / MAX) * 100}%` }} />
              </div>
              <span>{name}<strong>{percent(now)}{gap && "?"}</strong></span>
            </div>
          );
        })}
      </div>
      <p className="small">The line is the target: {TARGET / 10}% or less.</p>
      <div className="news" role="status">
        {!marked && <>AI summary: “Riverside missed its target because its labour cost is too high.”</>}
        {marked && !answer && <>AI summary: the same. But {percent(MOVED)} isn’t confirmed: Kelly’s shifts are all at Harbour, and her wages are charged to Riverside.</>}
        {answer && RESULT[answer]}
      </div>
      <div className="choices">
        {!marked && <button onClick={() => show(true)}>What’s missing?</button>}
        {marked && !answer && <>
          <button onClick={() => setAnswer("moved")}>She moved to Harbour</button>
          <button onClick={() => setAnswer("helping")}>She’s only helping out</button>
        </>}
        {answer && <button onClick={() => show(false)}>Start again</button>}
      </div>
      <p className="small">A sketch with invented stores, people and numbers. It isn’t a screen from Alpha.</p>
    </div>
  );
}
