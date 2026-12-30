import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { FiArrowRight } from "react-icons/fi";
import {
  SiChakraui, SiConvex, SiExpress, SiFastapi, SiFirebase, SiFramer, SiGithub, SiGooglecloud, SiKeras, SiMongodb, SiMui, SiNextdotjs, SiNodedotjs, SiNumpy, SiOpencv, SiPostgresql,
  SiPython, SiReact, SiReactquery, SiRedux, SiScikitlearn, SiTailwindcss, SiTensorflow, SiTypescript, SiVercel, SiZod,
} from "react-icons/si";

const ICONS = {
  "Chakra UI": SiChakraui,
  Convex: SiConvex,
  Express: SiExpress,
  FastAPI: SiFastapi,
  Firebase: SiFirebase,
  "Framer Motion": SiFramer,
  "Google Cloud": SiGooglecloud,
  Keras: SiKeras,
  "Material UI": SiMui,
  MongoDB: SiMongodb,
  "Next.js": SiNextdotjs,
  "Node.js": SiNodedotjs,
  NumPy: SiNumpy,
  OpenCV: SiOpencv,
  PostgreSQL: SiPostgresql,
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
  colour: "gold" | "green" | "cyan" | "indigo" | "grey" | "coral";
  /** A main project: a cover of overlapping screens under the name, with the notes beside the introduction. */
  wide?: boolean;
  href: string;
  name: string;
  kind: string;
  code?: string;
  story: [string, string][];
  tech: (keyof typeof ICONS)[];
  picture?: ReactNode;
  /** Something to use instead of a picture, so it isn’t wrapped in a link. */
  live?: ReactNode;
  children: ReactNode;
};

export default function Showcase({ colour, wide, href, name, kind, code, story, tech, picture, live, children }: Props) {
  return (
    <article className={`show ${colour}${wide ? " wide" : ""}`}>
      {live ? <div className="pic">{live}</div> : <a className="pic" href={href} tabIndex={-1} aria-hidden="true">{picture}</a>}
      <header>
        <h3><a href={href}>{name}</a></h3>
        <p>{kind}</p>
        {code && <a className="code" href={code} aria-label={`${name} code on GitHub`}><SiGithub /></a>}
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
      <a className="view" href={href} aria-label={`See how I built it: ${name}`}>See how I built it <FiArrowRight aria-hidden="true" /></a>
    </article>
  );
}
