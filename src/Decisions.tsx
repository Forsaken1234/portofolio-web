import { useEffect, useRef, useState } from "react";

// Four invented buying decisions. Rounds 1 and 2 show only a number; 3 and 4 show the sum behind it.
// In rounds 2 and 4 the delivery is cancelled, which the suggestion doesn't know.
const STEP = 10;
const ROUNDS = [
  { item: "carrots", expected: 120, stock: 40, arriving: 10, reason: false, cancelled: false },
  { item: "tomatoes", expected: 150, stock: 40, arriving: 40, reason: false, cancelled: true },
  { item: "onions", expected: 140, stock: 60, arriving: 20, reason: true, cancelled: false },
  { item: "spinach", expected: 120, stock: 40, arriving: 20, reason: true, cancelled: true },
];
type Round = (typeof ROUNDS)[number];
const suggest = (r: Round) => r.expected - r.stock - r.arriving;
const need = (r: Round) => suggest(r) + (r.cancelled ? r.arriving : 0);
const outcome = (diff: number) =>
  diff === 0 ? "exactly right" : `${Math.abs(diff)} kg ${diff > 0 ? "too much" : "short"}`;

function lesson(blind: number, explained: number) {
  if (explained !== 0)
    return "In round 4 the answer was on the screen: add back the 20 kg that never came. An explanation only helps if it’s noticed and used.";
  if (blind !== 0)
    return `Both cancelled deliveries needed a correction. With only a number you were ${outcome(blind)}. With the sum in view you were exactly right.`;
  return "You got both cancelled deliveries right. In round 2 that took a guess, because the page never said how much was arriving. In round 4 you could work it out.";
}

export default function Decisions() {
  const [bought, setBought] = useState<number[]>([]);
  const [buy, setBuy] = useState(suggest(ROUNDS[0]));
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // Move keyboard and screen-reader users to the new round, but not on first load.
  useEffect(() => {
    if (moved.current) heading.current?.focus({ preventScroll: true });
  }, [bought.length]);

  const go = (next: number[]) => {
    moved.current = true;
    setBought(next);
    if (next.length < ROUNDS.length) setBuy(suggest(ROUNDS[next.length]));
  };

  if (bought.length === ROUNDS.length) {
    const diffs = ROUNDS.map((r, i) => bought[i] - need(r));
    return (
      <div className="play">
        <h3 ref={heading} tabIndex={-1}>How you did</h3>
        <table>
          <thead>
            <tr><th scope="col">Round</th><th scope="col">You saw</th><th scope="col">You bought</th><th scope="col">Result</th></tr>
          </thead>
          <tbody>
            {ROUNDS.map((r, i) => (
              <tr key={r.item}>
                <th scope="row">{i + 1}. {r.item[0].toUpperCase() + r.item.slice(1)}{r.cancelled && <small>delivery cancelled</small>}</th>
                <td>{r.reason ? "The sum" : "A number"}</td>
                <td>{bought[i]} kg</td>
                <td className={diffs[i] === 0 ? "" : "off"}>{outcome(diffs[i])}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="lesson">{lesson(diffs[1], diffs[3])}</p>
        <p className="actions"><button className="button" onClick={() => go([])}>Try again</button></p>
      </div>
    );
  }

  const i = bought.length;
  const r = ROUNDS[i];
  return (
    <div className="play">
      <p className="count">Round {i + 1} of {ROUNDS.length}{i === 0 && ". You’re the buyer: take the suggestion or change it."}</p>
      <h3 ref={heading} tabIndex={-1}>Tomorrow’s {r.item}: the system suggests {suggest(r)} kg</h3>
      <p className="sum">
        {r.reason ? `${r.expected} kg ordered, less ${r.stock} in stock and ${r.arriving} arriving tonight.` : "It doesn’t say why."}
      </p>
      <p className={r.cancelled ? "news alert" : "news"}>
        {r.cancelled ? "The supplier just called. Tonight’s delivery is cancelled, and the system doesn’t know." : "No news from suppliers."}
      </p>
      <div className="choose">
        <div className="stepper" role="group" aria-label="Your order">
          <button onClick={() => setBuy(buy - STEP)} disabled={buy === 0} aria-label="Buy 10 kg less">−</button>
          <span aria-live="polite">{buy} kg</span>
          <button onClick={() => setBuy(buy + STEP)} disabled={buy >= 200} aria-label="Buy 10 kg more">+</button>
        </div>
        <button className="button" onClick={() => go([...bought, buy])}>Buy {buy} kg</button>
      </div>
    </div>
  );
}
