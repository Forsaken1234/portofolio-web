import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

/** A bar that stays in view through the chapters and marks the one being read. */
export function ChapterBar({ names }: { names: string[] }) {
  const [now, setNow] = useState("");
  useEffect(() => {
    // Only a thin strip near the top of the screen counts as "being read".
    const reading = new Set<string>();
    const seen = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? reading.add(e.target.id) : reading.delete(e.target.id)));
        setNow(names.map((n) => n.toLowerCase()).filter((id) => reading.has(id)).pop() ?? "");
      },
      { rootMargin: "-30% 0px -69% 0px" },
    );
    names.forEach((n) => seen.observe(document.getElementById(n.toLowerCase())!));
    return () => seen.disconnect();
  }, [names]);
  return (
    <nav className="chapter-bar glass" aria-label="Parts of the system" style={{ "--n": names.length, "--at": names.findIndex((n) => n.toLowerCase() === now) } as CSSProperties}>
      {now && <i aria-hidden="true" />}
      {names.map((n) => <a key={n} href={`#${n.toLowerCase()}`} aria-current={now === n.toLowerCase() || undefined}>{n}</a>)}
    </nav>
  );
}

export function Chapter({ name, title, tech, text, children }: { name: string; title: string; tech: string; text: ReactNode; children: ReactNode }) {
  return (
    <section className="chapter" id={name.toLowerCase()}>
      <div className="chapter-text">
        <h2 className="verb">{name}</h2>
        <div>
          <h3>{title}</h3>
          {text}
          <p className="meta">{tech}</p>
        </div>
      </div>
      {children}
    </section>
  );
}
