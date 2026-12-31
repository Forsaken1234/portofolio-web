import { useState, type ReactNode } from "react";
import Picture from "./Picture";

type View = {
  label: string;
  name: string;
  w: number;
  h: number;
  alt: string;
  caption: string;
};

/** Real screens, and a demo if there is one, one at a time in the same place. */
export default function Stage({ title, views, demo }: { title: string; views: View[]; demo?: ReactNode }) {
  const [shown, setShown] = useState(0);
  const view = views[shown];
  const labels = [...views.map((v) => v.label), ...(demo ? ["Try it"] : [])];
  return (
    <div className="real">
      {labels.length > 1 && (
        <div className="switch" role="group" aria-label={`${title}: what to show`}>
          {labels.map((label, i) => (
            <button key={label} aria-pressed={i === shown} onClick={() => setShown(i)}>{label}</button>
          ))}
        </div>
      )}
      {view ? (
        <figure key={view.name}>
          <a href={`/work/${view.name}.jpg`} aria-label={`Open full-size image: ${view.alt}`}>
            <Picture name={view.name} w={view.w} h={view.h} alt={view.alt} sizes="(max-width: 600px) 44rem, 88vw" />
          </a>
          <figcaption>{view.caption}</figcaption>
        </figure>
      ) : demo}
    </div>
  );
}
