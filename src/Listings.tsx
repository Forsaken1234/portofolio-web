import { useState } from "react";

// Invented listings, the same ones as in the screenshots. The photos are public domain.
const HOMES = [
  { name: "Brick house with a garden", rent: true, price: 1650, parking: true, furnished: false, offer: true, photo: 8 },
  { name: "Family home with a garage", rent: false, price: 395000, parking: true, furnished: false, offer: true, photo: 9 },
  { name: "Yellow bungalow", rent: false, price: 310000, parking: false, furnished: false, offer: false, photo: 12 },
  { name: "Top-floor flat with a balcony", rent: true, price: 1200, parking: true, furnished: true, offer: false, photo: 3 },
  { name: "Grey house near the school", rent: true, price: 1500, parking: true, furnished: false, offer: false, photo: 11 },
  { name: "Furnished studio", rent: true, price: 690, parking: false, furnished: true, offer: true, photo: 23 },
];
const KINDS = ["Rent or sale", "Rent", "Sale"];
const EXTRAS = [["parking", "Parking"], ["furnished", "Furnished"], ["offer", "On offer"]] as const;
type Extra = (typeof EXTRAS)[number][0];

export default function Listings() {
  const [kind, setKind] = useState(KINDS[1]);
  const [extras, setExtras] = useState<Extra[]>([]);

  const found = HOMES
    .filter((h) => kind === KINDS[0] || h.rent === (kind === "Rent"))
    .filter((h) => extras.every((e) => h[e]))
    .sort((a, b) => a.price - b.price);
  const toggle = (e: Extra) => setExtras((all) => (all.includes(e) ? all.filter((x) => x !== e) : [...all, e]));

  return (
    <div className="play listings">
      <h3>Find a home</h3>
      <div className="choices" role="group" aria-label="Rent or sale">
        {KINDS.map((k) => <button key={k} aria-pressed={kind === k} onClick={() => setKind(k)}>{k}</button>)}
      </div>
      <div className="choices" role="group" aria-label="Must have">
        {EXTRAS.map(([e, label]) => (
          <button key={e} aria-pressed={extras.includes(e)} onClick={() => toggle(e)}>{label}</button>
        ))}
      </div>
      <p role="status">
        <strong>{found.length === 0 ? "No homes match." : `${found.length} ${found.length === 1 ? "home" : "homes"}, cheapest first`}</strong>
        {found.length === 0 && " Take one filter off."}
      </p>
      <ul>
        {found.map((h) => (
          <li key={h.name}>
            <img src={`/work/home-${h.photo}.webp`} width={240} height={180} alt="" />
            <span>{h.name}</span>
            <strong>${h.price.toLocaleString("en-US")}{h.rent && <small> a month</small>}</strong>
          </li>
        ))}
      </ul>
      <p className="small">Invented homes and prices.</p>
    </div>
  );
}
