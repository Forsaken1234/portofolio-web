export type Box = [name: string, detail: string];

type Props = {
  /** Each inner list is one level of the system. A single list is drawn as steps from left to right. */
  diagram: Box[][];
  caption: string;
  rows: [label: string, points: string[]][];
};

export default function Spec({ diagram, caption, rows }: Props) {
  const steps = diagram.length === 1;
  return (
    <section className="feature spec" id="spec">
      <h2 className="big">Full specification</h2>
      <p className="lead">{caption}</p>
      <ol className={steps ? "diagram steps-across" : "diagram"}>
        {diagram.map((level, i) => (
          <li key={i}>
            <ul>
              {level.map(([name, detail]) => (
                <li key={name}>
                  <h3>{name}</h3>
                  <p>{detail}</p>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <dl className="sheet">
        {rows.map(([label, points]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              <ul>{points.map((p) => <li key={p}>{p}</li>)}</ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
