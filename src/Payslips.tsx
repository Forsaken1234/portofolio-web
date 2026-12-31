import useSeen from "./useSeen";

// The same invented pay, twice. The formulas and the overtime lines follow the real payslip’s layout.
type Row = [name: string, amount: number, how?: string];
const earnings: Row[] = [["Base pay", 36000], ["Meals", 3000], ["Overtime", 1305]];
const deductions: Row[] = [
  ["Labour insurance", 900, "36,000 × 12.5% × 20% = 900"],
  ["Health insurance", 558, "36,000 × 5.17% × 30% = 558"],
  ["Welfare fund", 180, "0.5%"],
];
const overtime = [["Hourly pay", "NT$ 150"], ["First 2 hours × 1.34", "804 (4 h)"], ["After that × 1.67", "501 (2 h)"]];
const sum = (rows: Row[]) => rows.reduce((total, [, n]) => total + n, 0);
const money = (n: number) => n.toLocaleString("en-US");

function Slip({ how }: { how?: boolean }) {
  const [ref, seen] = useSeen<HTMLDivElement>({ threshold: 0.55 });
  return (
    <div className={seen ? "payslip" : "payslip wait"} ref={ref}>
      <p className="month">December 2026</p>
      <div className="sums">
        {([["Earnings", earnings], ["Deductions", deductions]] as const).map(([title, rows]) => (
          <dl key={title} className={title.toLowerCase()}>
            <p>{title}</p>
            {rows.map(([name, n, formula]) => (
              <div key={name}><dt>{name}</dt><dd>{money(n)}</dd>{how && formula && <dd className="how">{formula}</dd>}</div>
            ))}
            <div className="total"><dt>Total</dt><dd>{money(sum(rows))}</dd></div>
          </dl>
        ))}
      </div>
      <p className="home"><span>Take-home pay</span><b>NT$ {money(sum(earnings) - sum(deductions))}</b></p>
      {how && (
        <dl className="worked">
          <p>Overtime details</p>
          {overtime.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
        </dl>
      )}
    </div>
  );
}

export default function Payslips() {
  return (
    <div className="payslips">
      <figure>
        <figcaption><b>Before</b> Amounts only. If 900 looks wrong, there’s nothing to check it against.</figcaption>
        <Slip />
      </figure>
      <figure>
        <figcaption><b>After</b> Insured salary × rate × the share you pay. Anyone can redo the sum.</figcaption>
        <Slip how />
      </figure>
      <p className="small">Both are redrawn for this page, with invented amounts and labels translated from Chinese.</p>
    </div>
  );
}
