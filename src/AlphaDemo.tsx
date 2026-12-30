import { useState } from "react";
import StoreCosts from "./StoreCosts";

// Small sketches of five Alpha systems. Every person, store and number is invented.

function Contracts() {
  const people = ["Kelly", "Ben", "Chloe"];
  const [picked, setPicked] = useState(["Kelly", "Ben"]);
  const [signed, setSigned] = useState<string[]>([]);
  const toggle = (p: string) => setPicked((all) => (all.includes(p) ? all.filter((x) => x !== p) : [...all, p]));

  return (
    <div className="play">
      <h3>Contracts waiting for the company to sign</h3>
      <ul className="ticks">
        {people.map((p) => {
          const done = signed.includes(p);
          return (
            <li key={p}>
              <label>
                <input type="checkbox" checked={done || picked.includes(p)} disabled={done} onChange={() => toggle(p)} />
                {p}
              </label>
              <small>{done ? "Hired, sent, signed by both" : "Hired, sent, signed by employee"}</small>
            </li>
          );
        })}
      </ul>
      <p className="news" role="status">
        {signed.length === people.length ? "All done. Each contract keeps its own history." : signed.length > 0 ? `Signed: ${signed.join(", ")}.` : "Tick the contracts to sign, then sign them together."}
      </p>
      <p className="actions">
        {signed.length === people.length
          ? <button className="button" onClick={() => { setSigned([]); setPicked(["Kelly", "Ben"]); }}>Start again</button>
          : <button className="button" disabled={picked.length === 0} onClick={() => { setSigned([...signed, ...picked]); setPicked([]); }}>Sign {picked.length || ""} together</button>}
      </p>
    </div>
  );
}

function Training() {
  const teams = [["Cooks", 18], ["Prep", 12], ["Dishwashing", 6]] as const;
  const [leftOut, setLeftOut] = useState<string[]>(["Dishwashing"]);
  const [assigned, setAssigned] = useState(false);
  const people = teams.reduce((sum, [t, n]) => sum + (leftOut.includes(t) ? 0 : n), 0);

  return (
    <div className="play">
      <h3>Who in the kitchen should take “Food safety”?</h3>
      <ul className="ticks">
        {teams.map(([t, n]) => (
          <li key={t}>
            <label>
              <input
                type="checkbox" checked={!leftOut.includes(t)}
                onChange={() => { setLeftOut((all) => (all.includes(t) ? all.filter((x) => x !== t) : [...all, t])); setAssigned(false); }}
              />
              {t}
            </label>
            <small>{n} people</small>
          </li>
        ))}
      </ul>
      <p className="news" role="status">
        {assigned ? `Assigned to ${people} people. Anyone who hasn’t finished gets a reminder.` : people === 0 ? "Choose at least one team." : `${people} people: the kitchen${leftOut.length ? `, except ${leftOut.join(" and ")}` : ""}.`}
      </p>
      <p className="actions">
        <button className="button" disabled={assigned || people === 0} onClick={() => setAssigned(true)}>{assigned ? "Assigned" : "Assign course"}</button>
      </p>
    </div>
  );
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const NEEDED = 2;
const OFF: Record<string, string[]> = { Kelly: ["Wed"], Ben: ["Mon", "Tue"], Chloe: ["Fri"] };

function Shifts() {
  const [shifts, setShifts] = useState(["Kelly Mon", "Chloe Mon", "Kelly Tue", "Chloe Tue", "Ben Wed", "Kelly Thu", "Ben Thu", "Kelly Fri", "Ben Fri"]);
  const toggle = (s: string) => setShifts((all) => (all.includes(s) ? all.filter((x) => x !== s) : [...all, s]));
  const short = DAYS.filter((d) => shifts.filter((s) => s.endsWith(d)).length < NEEDED);
  const clash = Object.entries(OFF).flatMap(([p, days]) => days.filter((d) => shifts.includes(`${p} ${d}`)).map((d) => `${p} on ${d}`));

  return (
    <div className="play">
      <h3>Plan the week: two people a day</h3>
      <table className="week">
        <thead><tr><td />{DAYS.map((d) => <th key={d} scope="col">{d}</th>)}</tr></thead>
        <tbody>
          {Object.keys(OFF).map((p) => (
            <tr key={p}>
              <th scope="row">{p}</th>
              {DAYS.map((d) => {
                const on = shifts.includes(`${p} ${d}`);
                const off = OFF[p].includes(d);
                return (
                  <td key={d}>
                    <button
                      className={off ? "off" : ""} aria-pressed={on} onClick={() => toggle(`${p} ${d}`)}
                      aria-label={`${p}, ${d}${off ? ", asked for the day off" : ""}`}
                    >
                      {on ? (off ? "!" : "✓") : off ? "off" : ""}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className={clash.length ? "news alert" : "news"} role="status">
        {short.length > 0 && `Short of people: ${short.join(", ")}. `}
        {clash.length > 0 && `Asked for the day off: ${clash.join(", ")}. You can still plan it, but talk to them first.`}
        {short.length + clash.length === 0 && "Every day is covered, and everyone has the days off they asked for."}
      </p>
      <p className="small">“off” is a day the person asked not to work. Press a day to add or remove a shift.</p>
    </div>
  );
}

const FOLLOW_UP = {
  Great: ["What did you like most?", "The food", "The service"],
  "Not good": ["What went wrong?", "The food", "The wait"],
} as const;

function Survey() {
  const [meal, setMeal] = useState<keyof typeof FOLLOW_UP | null>(null);
  const [why, setWhy] = useState<string | null>(null);
  const [question, ...answers] = meal ? FOLLOW_UP[meal] : ["How was your meal?"];

  return (
    <div className="play">
      <p className="count">{why ? "Finished" : `Question ${meal ? 2 : 1} of 2`}</p>
      <h3>{why ? "Thank you. Here’s your coupon." : question}</h3>
      <div className="choices guest">
        {!meal && (Object.keys(FOLLOW_UP) as (keyof typeof FOLLOW_UP)[]).map((a) => <button key={a} onClick={() => setMeal(a)}>{a}</button>)}
        {meal && !why && answers.map((a) => <button key={a} onClick={() => setWhy(a)}>{a}</button>)}
        {why && <button onClick={() => { setMeal(null); setWhy(null); }}>Start again</button>}
      </div>
      <p className="news" role="status">
        {why ? `The store sees: “${meal}”, “${why}”. The guest gets the coupon in LINE.` : meal ? `This question appears because the guest said “${meal}”.` : "The next question depends on this answer."}
      </p>
    </div>
  );
}

const DEMOS = { Contracts, Training, Shifts, Payroll: StoreCosts, Surveys: Survey };
type Name = keyof typeof DEMOS;

/** All five with tabs, or only the one named. */
export default function AlphaDemo({ only }: { only?: Name }) {
  const [tab, setTab] = useState<Name>(only ?? "Payroll");
  const Demo = DEMOS[tab];
  return (
    <div className="alpha-demo">
      {!only && (
        <div className="switch" role="group" aria-label="Alpha: choose a system">
          {(Object.keys(DEMOS) as Name[]).map((n) => <button key={n} aria-pressed={n === tab} onClick={() => setTab(n)}>{n}</button>)}
        </div>
      )}
      <Demo />
      {!only && tab !== "Payroll" && <p className="small">A sketch with invented people. It isn’t a screen from Alpha.</p>}
    </div>
  );
}
