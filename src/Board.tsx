import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { FiArrowLeft, FiClock, FiPlayCircle } from "react-icons/fi";
import useSeen from "./useSeen";

// A small working model of Alpha's systems, drawn like the real screens.
// The people, pay and answers are invented; the overtime rates are Taiwan's.

type Day = "A" | "B" | "A+" | "B+" | "Off" | "Rest" | "Rest+";
type Slip = { full: string; base: number; week: Day[] };

const DAYS = [["21", "Thu"], ["22", "Fri"], ["23", "Sat"], ["24", "Sun"], ["25", "Mon"], ["26", "Tue"], ["27", "Wed"]];
const LONG = ["Thursday", "Friday", "Saturday", "Sunday", "Monday", "Tuesday", "Wednesday"];
const TIMES: Partial<Record<Day, string>> = {
  A: "10:00–18:00", "A+": "10:00–21:00", "Rest+": "10:00–18:00",
  B: "14:00–22:00", "B+": "11:00–22:00",
};
const WORKED: Record<Day, number> = { A: 7, B: 7, "Rest+": 7, "A+": 10, "B+": 10, Off: 0, Rest: 0 };
const NEXT: Record<Day, Day> = { A: "A+", "A+": "A", B: "B+", "B+": "B", Rest: "Rest+", "Rest+": "Rest", Off: "Off" };
const TEAM: Record<string, Slip> = {
  Kelly: { full: "Kelly Wang", base: 36000, week: ["A", "A", "A", "Off", "Rest", "B", "B"] },
  Anna: { full: "Anna Lin", base: 42000, week: ["A", "A", "A", "A", "A", "Off", "Rest"] },
  Joyce: { full: "Joyce Wu", base: 34800, week: ["Rest", "B", "B", "B", "A", "A", "Off"] },
  Mei: { full: "Mei Chang", base: 33600, week: ["B", "Off", "Rest", "A", "A", "A", "A"] },
};
const PEOPLE = Object.keys(TEAM);
const FIRST = "Kelly";
const money = (n: number) => Math.round(n).toLocaleString("en");
const hours = (week: Day[]) => week.reduce((sum, d) => sum + WORKED[d], 0);

function pay({ base, week }: Slip) {
  const rate = base / 240;
  const longer = week.filter((d) => d === "A+" || d === "B+").length;
  const rest = week.filter((d) => d === "Rest+").length;
  // A longer day is 10 hours: 2 past the normal 8. A rest-day shift is 7: the first 2 at 1.34, the other 5 at 1.67.
  const low = 2 * (longer + rest);
  const high = 5 * rest;
  const overtime = Math.round(rate * (low * 1.34 + high * 1.67));
  const lowPay = Math.round(rate * low * 1.34);
  const income: [string, number][] = [["Base pay", base], ["Meals", 3000], ["Overtime", overtime]];
  const taken: [string, number][] = [["Labour insurance", Math.round(base * 0.025)], ["Health insurance", Math.round(base * 0.0155)], ["Welfare fund", Math.round(base * 0.005)]];
  const total = (rows: [string, number][]) => rows.reduce((sum, [, n]) => sum + n, 0);
  return { rate, low, high, lowPay, highPay: overtime - lowPay, overtime, income, taken, earned: total(income), off: total(taken), net: total(income) - total(taken) };
}

function Hire() {
  const [signed, setSigned] = useState(false);
  const steps = [["Created", "2026/12/14 09:10"], ["Emailed", "2026/12/14 09:11"], ["Signed", signed ? "2026/12/15 19:42" : ""], ["Countersigned", signed ? "2026/12/16 10:05" : ""]];
  return (
    <section className="tile hire" aria-label="Hire: contracts">
      <h4>Hire <span>Contracts</span></h4>
      <div className="app serif">
        <div className="who"><b>Kelly Wang</b><em className={signed ? "signed" : ""}>{signed ? "Countersigned" : "Waiting"}</em></div>
        <div className="card">
          <b>History</b>
          <ol aria-live="polite">{steps.map(([what, time]) => <li key={what} className={time ? "" : "todo"}>{what}<small>{time || "Waiting"}</small></li>)}</ol>
        </div>
        <button className={signed ? "plain" : "gold"} onClick={() => setSigned(!signed)}>{signed ? "Start again" : "Sign as Kelly"}</button>
      </div>
    </section>
  );
}

function Train() {
  const [done, setDone] = useState(false);
  return (
    <section className={`tile train${done ? " done" : ""}`} aria-label="Train: courses">
      <h4>Train <span>Courses</span></h4>
      <div className="app serif">
        <div className="ring-row">
          <svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" /><circle cx="20" cy="20" r="17" pathLength="3" /></svg>
          <p>Welcome back, Kelly<b>{done ? "All done" : "1 course left"}</b></p>
        </div>
        <div className="card course">
          <div className="cover">{!done && <em>6 days overdue</em>}<b>Service</b><small>Welcome · respond · report</small><span><FiPlayCircle aria-hidden="true" /> 1</span></div>
          <div className="info"><b>Service basics</b><small>1 credit · {done ? "1/1" : "0/1"}</small><time>{done ? "Completed" : <><FiClock aria-hidden="true" /> 2026/12/24</>}</time></div>
        </div>
        <button className={done ? "plain" : "gold"} onClick={() => setDone(!done)}>{done ? "Start again" : "Watch the course"}</button>
      </div>
    </section>
  );
}

const share = (n: number, total: number) => `${n} (${Math.round((n / total) * 100)}%)`;

function Listen() {
  const [stars, setStars] = useState(0);
  const [answer, setAnswer] = useState("");
  const rated = [0, 6, 6, 13, 21].map((n, i) => n + (stars === i + 1 ? 1 : 0));
  const guests = rated.reduce((a, b) => a + b);
  const mean = rated.reduce((sum, n, i) => sum + n * (i + 1), 0) / guests;
  const low = stars > 0 && stars < 4;
  const picks = Object.entries(low ? { "The wait": 6, "The food": 4, "The service": 3, "The price": 2 } : { "Dry noodles": 16, "Chicken soup": 12, "Side dishes": 8, Dessert: 5 })
    .map(([o, n]) => [o, n + (o === answer ? 1 : 0)] as const);
  const votes = picks.reduce((sum, [, n]) => sum + n, 0);
  return (
    <section className="tile listen" aria-label="Listen: guest surveys">
      <h4>Listen <span>Guest surveys</span></h4>
      <div className="app serif">
        <div className="card">
          <p className="q">Q1 Rating <em>Required</em></p>
          <p>How was your meal today?</p>
          <div className="mean"><b>{mean.toFixed(1)}</b><small>Average score, {guests} guests</small></div>
          <ul className="bars5">
            {rated.map((n, i) => <li key={i}><span>{i + 1} {i ? "stars" : "star"}</span><i><i style={{ width: `${(n / 22) * 100}%` }} /></i><span>{share(n, guests)}</span></li>).reverse()}
          </ul>
          <div className="stars" role="group" aria-label="Your rating">
            <span>{stars ? "Yours" : "Rate it"}</span>
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} aria-label={`${n} ${n === 1 ? "star" : "stars"}`} aria-pressed={n === stars} className={n <= stars ? "on" : ""} onClick={() => { setStars(n); setAnswer(""); }}>{n <= stars ? "★" : "☆"}</button>
            ))}
          </div>
        </div>
        <div className="card follow" aria-live="polite">
          <div key={String(low)}>
            <p className="q">Q2 Single choice <em className="if">{low ? "After 1–3 stars" : "After 4–5 stars"}</em></p>
            <p className="ask">{low ? "What should we fix first?" : "Which dish did you like most?"}</p>
            {picks.map(([o, n]) => (
              <button key={o} aria-pressed={o === answer} onClick={() => setAnswer(o === answer ? "" : o)}>
                <span>{o}</span><i><i style={{ width: `${(n / votes) * 100}%` }} /></i><span>{share(n, votes)}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Board() {
  const [weeks, setWeeks] = useState(TEAM);
  const [who, setWho] = useState(FIRST);
  const [at, setAt] = useState([0, 4]);
  const [news, setNews] = useState("A shift ends up on somebody’s payslip. Choose Kelly’s rest day, Monday, and watch the pay.");
  const grid = useRef<HTMLDivElement>(null);
  // The day that changes and the line that explains it. Either can be lower, depending on the layout.
  const [monday, mondaySeen] = useSeen<HTMLButtonElement>({ rootMargin: "0px 0px -12% 0px" });
  const [line, lineSeen] = useSeen<HTMLParagraphElement>({ rootMargin: "0px 0px -12% 0px" });
  const seen = mondaySeen && lineSeen;
  const touched = useRef(false);
  const slip = pay(weeks[who]);
  const extra = slip.net - pay(TEAM[who]).net;

  const change = (name: string, d: number) => {
    const person = weeks[name];
    const to = NEXT[person.week[d]];
    setWho(name);
    setAt([PEOPLE.indexOf(name), d]);
    if (to === "Off") return setNews(`${LONG[d]} is ${name}’s protected day off. The planner won’t put a shift there.`);
    const after = { ...person, week: person.week.map((x, i) => (i === d ? to : x)) };
    setWeeks({ ...weeks, [name]: after });
    const diff = pay(after).net - pay(person).net;
    setNews(
      to === "Rest+" ? `${name} agrees to work on ${LONG[d]}, a rest day. The payslip goes up by NT$${money(diff)}.`
      : to === "Rest" ? `${name} rests on ${LONG[d]} again. The extra pay is gone.`
      : diff > 0 ? `${name} stays 2 hours over on ${LONG[d]}. The payslip goes up by NT$${money(diff)}.`
      : `${name} is back to normal hours on ${LONG[d]}.`,
    );
  };

  // Shows itself once: Kelly's Monday is pressed as a visitor would press it, unless they get there first.
  useEffect(() => {
    if (!seen || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => {
      if (touched.current) return;
      monday.current?.click();
      setNews((n) => `${n} Now try a day yourself.`);
    }, 1900);
    return () => clearTimeout(timer);
  }, [seen, monday]);

  // One tab stop for the whole planner; the arrow keys move between days.
  const move = (e: KeyboardEvent) => {
    const step = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[e.key];
    if (!step) return;
    e.preventDefault();
    const to = [Math.min(3, Math.max(0, at[0] + step[0])), Math.min(6, Math.max(0, at[1] + step[1]))];
    setAt(to);
    grid.current?.querySelectorAll<HTMLButtonElement>("button")[to[0] * 7 + to[1]].focus();
  };

  const label = (d: Day) =>
    d === "Off" ? "protected day off" : d === "Rest" ? "rest day" : d === "Rest+" ? "working on a rest day" : `shift ${TIMES[d]}${d.endsWith("+") ? ", 2 hours over" : ""}`;

  return (
    <div className={seen ? "board seen" : "board"} onPointerDown={() => { touched.current = true; }} onKeyDown={() => { touched.current = true; }}>
      <Hire />
      <Train />
      <section className="tile schedule" aria-label="Schedule: shift planner">
        <h4>Schedule <span>Shift planner</span></h4>
        <div className="app planner" ref={grid} role="group" aria-label="Shifts this week. Use the arrow keys to move between days." onKeyDown={move}>
          <span className="head">Staff <small>Hours</small></span>
          {DAYS.map(([n, d]) => <span key={n} className="day"><b>{n}</b>{d}</span>)}
          <p className="group"><b>Front of house</b> <span>Full-time 4</span> <span>This week {PEOPLE.reduce((sum, p) => sum + hours(weeks[p].week), 0)} hours</span></p>
          {PEOPLE.map((name, r) => [
            <span key={name} className={`name${name === who ? " picked" : ""}`}><span>{name} <i>{weeks[name].full.split(" ")[1]}</i></span><b key={hours(weeks[name].week)}>{hours(weeks[name].week)}</b></span>,
            ...weeks[name].week.map((d, c) => {
              const time = TIMES[d];
              return (
                <button
                  key={name + c}
                  ref={name === FIRST && c === 4 ? monday : undefined}
                  className={`${time ? (d[0] === "B" ? "B" : "A") : "free"}${weeks === TEAM && name === FIRST && c === 4 ? " first" : ""}`}
                  tabIndex={r === at[0] && c === at[1] ? 0 : -1}
                  aria-label={`${name}, ${LONG[c]}: ${label(d)}`}
                  onFocus={() => setAt([r, c])}
                  onClick={() => change(name, c)}
                >
                  {time ? <><b>{d[0] === "B" ? "B" : "A"}</b><span>{time.replace(/:00/g, "")}</span>{d.endsWith("+") ? <em>{d === "Rest+" ? "Rest day" : "+2 h"}</em> : null}</> : d}
                </button>
              );
            }),
          ])}
        </div>
      </section>
      <p className="status" ref={line}><span role="status"><span key={news}>{news}</span></span>
        {weeks !== TEAM && <button className="plain" onClick={() => { setWeeks(TEAM); setWho(FIRST); setAt([0, 4]); setNews("Back to the first plan. Choose any day and watch the pay."); }}>Start again</button>}
      </p>
      <section className="tile pay" aria-label="Pay: payslip">
        <h4>Pay <span>Payslips</span></h4>
        <div className="app">
          <p className="card titlebar"><FiArrowLeft aria-hidden="true" /> <b>My payslip</b></p>
          <div className="card slip-card" key={who}>
            <div className="heading"><b>February 2027</b><p><span>Name</span><span>{weeks[who].full}</span></p><p><span>Period</span><span>2027/01/21 – 02/20</span></p></div>
            <div className="cols">
              {([["Earnings", slip.income, slip.earned], ["Deductions", slip.taken, slip.off]] as const).map(([title, rows, total]) => (
                <dl key={title} className={title.toLowerCase()}>
                  <p>{title}</p>
                  {rows.map(([what, n]) => <div key={what + (what === "Overtime" ? n : "")} className={what === "Overtime" && n ? "new" : ""}><dt>{what}</dt><dd>{money(n)}</dd></div>)}
                  <div className="total"><dt>Total</dt><dd>{money(total)}</dd></div>
                </dl>
              ))}
            </div>
            <p className="net"><span>Take-home pay{extra > 0 && <em key={extra}>+{money(extra)}</em>}</span><b key={slip.net}>NT$ {money(slip.net)}</b></p>
            <div className="detail">
              <b>Overtime details</b>
              <p><span>Hourly pay</span><span>NT$ {slip.rate}</span></p>
              <p><span>First 2 hours × 1.34</span><span>{money(slip.lowPay)} ({slip.low} h)</span></p>
              <p><span>After that × 1.67</span><span>{money(slip.highPay)} ({slip.high} h)</span></p>
            </div>
          </div>
        </div>
      </section>
      <Listen />
    </div>
  );
}
