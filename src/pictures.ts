import { isLand } from "./land";
import { inSymbol } from "./ntust";

// The dots of the opening, and the pictures they form. Positions are shares of the canvas width, from its middle.
/** mark: 1 or more is gold, and -1 is the blue of the university. */
type Dot = { x: number; y: number; mark?: number };
export type Point = [x: number, y: number, z: number];

const RAD = Math.PI / 180;

/** A place on a unit globe, with longitude 116°E, between the two cities, facing the front. */
export function place(lat: number, lon: number): Point {
  const flat = Math.cos(lat * RAD);
  return [flat * Math.sin((lon - 116) * RAD), Math.sin(lat * RAD), flat * Math.cos((lon - 116) * RAD)];
}

/** Land only, spread evenly, from left to right as first seen. */
export const land: Point[] = [];
const SPREAD = 15000;
for (let i = 0; i < SPREAD; i++) {
  const lat = Math.asin(1 - (2 * i + 1) / SPREAD) / RAD;
  const lon = ((i * 137.50776) % 360) - 180;
  if (isLand(lat, lon)) land.push(place(lat, lon));
}
land.sort((a, b) => a[0] - b[0]);

/** A calendar page. The last three days are marked 1, 2 and 3: they fly off, and the outlines left behind are marked 0.3. */
function month(): Dot[] {
  const dots: Dot[] = [];
  const [left, right, top, bottom] = [-0.325, 0.325, -0.27, 0.31];
  const line = (x1: number, y1: number, x2: number, y2: number, mark = 0) => {
    const n = Math.round(Math.hypot(x2 - x1, y2 - y1) / 0.0065);
    for (let i = 0; i <= n; i++) dots.push({ x: x1 + ((x2 - x1) * i) / n, y: y1 + ((y2 - y1) * i) / n, mark });
  };
  line(left, top, left, bottom);
  line(right, top, right, bottom);
  line(left, bottom, right, bottom);
  for (let row = 0; row < 9; row++) {
    for (let i = 0; i <= 78; i++) {
      const x = left + (i / 78) * (right - left);
      // The bar at the top, with a gap around each ring.
      if (Math.abs(Math.abs(x) - 0.17) > 0.024) dots.push({ x, y: top + row * 0.0083 });
    }
  }
  for (const x of [-0.17, 0.17]) for (const side of [-0.004, 0.004]) line(x + side, top - 0.05, x + side, top + 0.035);
  for (let day = 0; day < 30; day++) {
    const at = day + 2;
    const x = ((at % 7) - 3) * 0.086;
    const y = -0.125 + Math.floor(at / 7) * 0.09;
    const mark = Math.max(0, day - 26);
    for (let i = 0; i < 81; i++) dots.push({ x: x + ((i % 9) - 4) * 0.0078, y: y + (Math.floor(i / 9) - 4) * 0.0078, mark });
    if (!mark) continue;
    const r = 0.0312;
    line(x - r, y - r, x + r, y - r, 0.3);
    line(x - r, y + r, x + r, y + r, 0.3);
    line(x - r, y - r, x - r, y + r, 0.3);
    line(x + r, y - r, x + r, y + r, 0.3);
  }
  return dots;
}

function symbol(): Dot[] {
  const dots: Dot[] = [];
  for (let i = 0; i < 64 * 64; i++) {
    const [x, y] = [i % 64, Math.floor(i / 64)];
    if (inSymbol(x, y)) dots.push({ x: (x - 31.5) * 0.0104, y: (y - 31.5) * 0.0104, mark: -1 });
  }
  return dots;
}

/** Every point of a fine grid that lies within a stroke drawn through these corners. */
function stroke(corners: [number, number][], half: number): Dot[] {
  const dots: Dot[] = [];
  const step = 0.0085;
  for (let y = -0.3; y < 0.3; y += step) {
    for (let x = -0.3; x < 0.3; x += step) {
      const near = corners.slice(1).some(([bx, by], i) => {
        const [ax, ay] = corners[i];
        const t = Math.min(1, Math.max(0, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2 || 1)));
        return Math.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay)) < half;
      });
      if (near) dots.push({ x, y, mark: 1 });
    }
  }
  return dots;
}

const tick = () => stroke([[-0.17, 0.015], [-0.05, 0.13], [0.18, -0.13]], 0.037);

function question(): Dot[] {
  const hook: [number, number][] = [];
  for (let a = 190; a <= 400; a += 7) hook.push([0.1 * Math.cos((a * Math.PI) / 180), -0.085 + 0.1 * Math.sin((a * Math.PI) / 180)]);
  return [...stroke([...hook, [0.012, 0.035], [0, 0.07]], 0.033), ...stroke([[0, 0.175], [0, 0.175]], 0.038)];
}

function ring(): Dot[] {
  const dots: Dot[] = [];
  for (let lap = 0; lap < 3; lap++) {
    for (let i = 0; i < 270; i++) {
      const a = ((i + lap / 2) / 270) * 2 * Math.PI;
      dots.push({ x: (0.315 + lap * 0.0085) * Math.cos(a), y: (0.315 + lap * 0.0085) * Math.sin(a) });
    }
  }
  return dots;
}

/** Gives each of `count` dots a place in the picture, keeping left on the left so the dots flow instead of crossing. */
const fit = (picture: Dot[], count: number) => {
  picture.sort((a, b) => a.x - b.x);
  return Array.from({ length: count }, (_, i) => picture[Math.floor((i * picture.length) / count)]);
};
/** Every third dot stays in the ring, so only the sign inside it changes. */
const inRing = (sign: Dot[]) => {
  const around = fit(ring(), Math.ceil(land.length / 3));
  const inside = fit(sign, land.length);
  return land.map((_, i) => (i % 3 ? inside[i] : around[i / 3]));
};

/** For the second and third facts, then the two signs of the fourth. The first is the globe itself. */
export const pictures: Dot[][] = [fit(month(), land.length), fit(symbol(), land.length), inRing(tick()), inRing(question())];
