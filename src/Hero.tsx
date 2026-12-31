import { useEffect, useState, type ReactNode } from "react";
import Dots from "./Dots";
import { CV } from "./Layout";

/** Each fact, and what the dots draw while it is shown. */
const facts: [title: string, fact: ReactNode, caption: string][] = [
  ["Now", <>Full-stack engineer at <a href="/alpha/">Alpha Dining Group</a>, Taipei</>, "From Indonesia to Taipei"],
  ["Recent result", "About three days less work on monthly payroll for 700+ staff", "Three days less, every month"],
  ["Education", "BSc Computer Science, NTUST. GPA 3.81 out of 4.3", "National Taiwan University of Science and Technology"],
  ["Wants to study", "How people decide when to trust a number or an AI suggestion", "Trust it, or question it?"],
];

export default function Hero() {
  const [scene, setScene] = useState(0);
  // Goes through the four once and ends on the globe. Choosing a fact takes over.
  const [playing, setPlaying] = useState(() => !matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [first, setFirst] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      if (document.hidden || scrollY > innerHeight * 0.6) return;
      setFirst(false);
      setScene((scene + 1) % facts.length);
      if (scene === facts.length - 1) setPlaying(false);
    }, first ? 4400 : 5000);
    return () => clearInterval(timer);
  }, [playing, scene, first]);

  const choose = (i: number) => {
    setPlaying(false);
    setScene(i);
  };

  return (
    <section className="hero">
      <Dots scene={scene} caption={facts[scene][2]} />
      <div className="wrap">
        <h1>
          <span>Christopher</span> <span>Ardell Iman <i lang="zh-Hant">余忠信</i></span>
        </h1>
        <p className="says">I build tools that help people make decisions, from payroll to purchasing.</p>
        <p className="actions">
          <a className="button" href="#work">See my work</a>
          <a className="button quiet" href={CV}>Download CV</a>
        </p>
        <dl className={playing ? "glance playing" : "glance"}>
          {facts.map(([title, fact], i) => (
            <div key={title} className={i === scene ? "on" : ""} onPointerEnter={(e) => e.pointerType === "mouse" && choose(i)}>
              <dt><button aria-pressed={i === scene} onClick={() => choose(i)}>{title}</button></dt>
              <dd>{fact}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
