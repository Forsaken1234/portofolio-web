export type Box = [name: string, detail: string];

type Rows = [label: string, points: string[]][];

type Props = {
  /** Each inner list is one level of the system. A single list is drawn as steps from left to right. */
  diagram: Box[][];
  caption: string;
  /** How the hard parts were solved, shown before the features. */
  engineering?: Rows;
  rows: Rows;
};

function Sheet({ rows }: { rows: Rows }) {
  return (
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
  );
}

export default function Spec({ diagram, caption, engineering, rows }: Props) {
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
      {engineering && (
        <>
          <h3 className="part">How I solved the hard parts</h3>
          <Sheet rows={engineering} />
          <h3 className="part">What the systems do</h3>
        </>
      )}
      <Sheet rows={rows} />
    </section>
  );
}
