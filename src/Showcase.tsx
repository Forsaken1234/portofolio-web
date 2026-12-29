import { useState, type ReactNode } from "react";
import type { IconType } from "react-icons";
import {
  SiChakraui, SiConvex, SiExpress, SiFastapi, SiFirebase, SiFramer, SiGithub, SiKeras, SiMongodb, SiMui, SiNextdotjs, SiNodedotjs, SiNumpy, SiOpencv,
  SiPython, SiReact, SiReactquery, SiRedux, SiScikitlearn, SiTailwindcss, SiTensorflow, SiTypescript, SiVercel, SiZod,
} from "react-icons/si";

const ICONS = {
  "Chakra UI": SiChakraui,
  Convex: SiConvex,
  Express: SiExpress,
  FastAPI: SiFastapi,
  Firebase: SiFirebase,
  "Framer Motion": SiFramer,
  Keras: SiKeras,
  "Material UI": SiMui,
  MongoDB: SiMongodb,
  "Next.js": SiNextdotjs,
  "Node.js": SiNodedotjs,
  NumPy: SiNumpy,
  OpenCV: SiOpencv,
  Python: SiPython,
  React: SiReact,
  "React Query": SiReactquery,
  "Redux Toolkit": SiRedux,
  "scikit-learn": SiScikitlearn,
  "Tailwind CSS": SiTailwindcss,
  TensorFlow: SiTensorflow,
  "TensorFlow.js": SiTensorflow,
  TypeScript: SiTypescript,
  Vercel: SiVercel,
  Zod: SiZod,
} satisfies Record<string, IconType>;

type Props = {
  colour: "green" | "indigo" | "grey" | "coral" | "gold";
  href: string;
  name: string;
  kind: string;
  code?: string;
  story: [string, string][];
  tech: (keyof typeof ICONS)[];
  demo: ReactNode;
  tryLabel?: string;
  picture?: ReactNode;
  note?: string;
  children: ReactNode;
};

export default function Showcase({ colour, href, name, kind, code, story, tech, demo, tryLabel, picture, note, children }: Props) {
  const [real, setReal] = useState(true);
  return (
    <article className={`show ${colour}`}>
      <div className="stage">
        {picture && (
          <div className="switch" role="group" aria-label={`${name}: what to show`}>
            <button aria-pressed={real} onClick={() => setReal(true)}>Real screens</button>
            <button aria-pressed={!real} onClick={() => setReal(false)}>{tryLabel}</button>
          </div>
        )}
        {picture && real ? <a className="pic" href={href} aria-label={`View project: ${name}`}>{picture}</a> : demo}
        {note && real && <p className="small">{note}</p>}
      </div>
      <div>
        <header>
          <h3>{name}</h3>
          <p>{kind}</p>
          {code && <a href={code} aria-label={`${name} code on GitHub`}><SiGithub /></a>}
        </header>
        <p className="intro">{children}</p>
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
        <a className="view" href={href} aria-label={`View project: ${name}`}>View project <span aria-hidden="true">→</span></a>
      </div>
    </article>
  );
}
