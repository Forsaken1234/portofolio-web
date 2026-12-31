import { useState } from "react";

// The real pricing mistake, made small. One kilo is bought for NT$50; every number is invented.
const PAID = 50;
const money = (n: number) => `NT$${Math.abs(n).toFixed(2)}`;
const result = (n: number) => (n === 0 ? "breaks even" : `${n > 0 ? "earns" : "loses"} ${money(n)}`);

export default function WasteCost() {
  const [waste, setWaste] = useState(20);
  const [price, setPrice] = useState(61);
  const added = (PAID * (100 + waste)) / 100;
  const shared = Math.round((PAID * 10000) / (100 - waste)) / 100;
  const [before, after] = [price - added, price - shared];

  const controls = [
    { name: "Thrown away", value: `${waste}%`, set: setWaste, now: waste, step: 5, min: 0, max: 40 },
    { name: "Selling price", value: `NT$${price}`, set: setPrice, now: price, step: 1, min: 45, max: 90 },
  ];
  return (
    <div className="play">
      <h3>Will this cabbage make money?</h3>
      <p className="sum">You buy it for NT${PAID} a kilo. Change how much is thrown away, or the selling price.</p>
      <div className="choose">
        {controls.map((c) => (
          <div key={c.name}>
            <p>{c.name}</p>
            <div className="stepper" role="group" aria-label={c.name}>
              <button onClick={() => c.set(c.now - c.step)} disabled={c.now <= c.min} aria-label={`${c.name}: less`}>−</button>
              <span aria-live="polite">{c.value}</span>
              <button onClick={() => c.set(c.now + c.step)} disabled={c.now >= c.max} aria-label={`${c.name}: more`}>+</button>
            </div>
          </div>
        ))}
      </div>
      <table>
        <thead><tr><th scope="col">The sum</th><th scope="col">Cost a kilo</th><th scope="col">Each kilo</th></tr></thead>
        <tbody>
          <tr>
            <th scope="row">My first version<small>{PAID} × {(1 + waste / 100).toFixed(2)}</small></th>
            <td>{money(added)}</td><td className={before < 0 ? "off" : ""}>{result(before)}</td>
          </tr>
          <tr>
            <th scope="row">Corrected<small>{PAID} ÷ {(1 - waste / 100).toFixed(2)}</small></th>
            <td>{money(shared)}</td><td className={after < 0 ? "off" : ""}>{result(after)}</td>
          </tr>
        </tbody>
      </table>
      <p className={before >= 0 && after < 0 ? "news alert" : "news"} role="status">
        {waste === 0 ? "With nothing thrown away, both sums agree."
          : before >= 0 && after < 0 ? "The first version calls this price safe, but every kilo loses money."
          : after < 0 ? "Both sums show a loss. The first version makes it look smaller."
          : `This price is safe, but the first version puts the cost ${money(shared - added)} too low.`}
      </p>
    </div>
  );
}
