import type { ReactNode } from "react";
import { FiArrowRight } from "react-icons/fi";
import { SiGithub } from "react-icons/si";
import { ICONS, type Tool } from "./icons";

type Props = {
  colour: "gold" | "green" | "cyan" | "indigo" | "grey" | "coral";
  /** A main project: a cover of overlapping screens under the name, with the notes beside the introduction. */
  wide?: boolean;
  href: string;
  name: string;
  kind: string;
  code?: string;
  story: [string, string][];
  tech: Tool[];
  picture?: ReactNode;
  /** Something to use instead of a picture, so it isn’t wrapped in a link. */
  live?: ReactNode;
  children: ReactNode;
};

export default function Showcase({ colour, wide, href, name, kind, code, story, tech, picture, live, children }: Props) {
  const Name = wide ? "h2" : "h3";
  return (
    <article className={`show ${colour}${wide ? " wide" : ""}`}>
      {live ? <div className="pic">{live}</div> : <a className="pic" href={href} tabIndex={-1} aria-hidden="true">{picture}</a>}
      <header>
        <Name><a href={href}>{name}</a></Name>
        <p>{kind}</p>
        {code && <a className="code" href={code} aria-label={`${name} code on GitHub`}><SiGithub /></a>}
      </header>
      <p className="intro">{wide ? <span className="ink">{children}</span> : children}</p>
      <dl className="story">
        {story.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <ul className="tech" aria-label="Built with">
        {tech.map((t) => {
          const Icon = ICONS[t];
          return <li key={t}><Icon aria-hidden="true" />{t}</li>;
        })}
      </ul>
      <a className="view" href={href} aria-label={`See how I built it: ${name}`}>See how I built it <FiArrowRight aria-hidden="true" /></a>
    </article>
  );
}
