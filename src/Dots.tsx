import { useEffect, useRef } from "react";
import { land, pictures, place, type Point } from "./pictures";
import { useTheme } from "./theme";

// Everything about a dot is worked out on the graphics chip. Each frame sends only a few numbers.
const VERTEX = `
attribute vec3 globe, month, symbol, tick, question; // Where the dot goes in each picture. After the globe, z is its mark.
attribute vec3 kind; // x: random. y: how far along the way to Taipei, or -1 for land. z: size.
uniform vec4 early, late; // How much of each picture is showing, for the first dots to leave and the last.
uniform vec2 ask; // From the tick to the question mark, again for the first dots and the last.
uniform float gone; // Seconds since the three days left the calendar.
uniform vec3 hand; // Where the pointer is, and how hard it pushes.
uniform vec2 tilt;
uniform float spin, drawn, unit, time;
varying vec4 look; // x: how solid. y: gold, or blue below zero. z: the way to Taipei.

void main() {
  vec4 w = mix(early, late, kind.x);
  float moving = clamp(1.0 - dot(w, w), 0.0, 1.0);

  float c = cos(spin), s = sin(spin);
  vec3 g = vec3(globe.x * c + globe.z * s, globe.y, globe.z * c - globe.x * s);
  g = vec3(g.x, g.y * 0.9759 - g.z * 0.2182, g.y * 0.2182 + g.z * 0.9759);

  // Each marked day turns gold, then lifts off the page towards you, one after another.
  float day = step(0.5, month.z);
  float leave = day * clamp((gone - month.z * 0.22) / 1.15, 0.0, 1.0);
  float gold = w.y * day * smoothstep(-0.8, -0.35, gone) + w.z * symbol.z + w.w * tick.z;

  float q = mix(ask.x, ask.y, kind.x);
  vec2 sign = mix(tick.xy, question.xy, q);
  moving = max(moving, w.w * 0.9 * q * (1.0 - q) * step(0.001, distance(tick.xy, question.xy)));

  vec3 p = w.x * g * 0.4;
  p += w.y * (vec3(month.x, -month.y, 0.0) + leave * leave * vec3(0.06 + 0.05 * month.z, 0.46, 0.7));
  p += w.z * vec3(symbol.x, -symbol.y, 0.0);
  p += w.w * vec3(sign.x, -sign.y, 0.0);

  // In flight, each dot swings out on its own curve, some of them towards you.
  float a = kind.x * 6.2832, b = fract(kind.x * 57.0) * 6.2832;
  p += moving * vec3(cos(a + time) * 0.2, sin(b + time) * 0.2, 0.1 + 0.4 * sin(a * 3.0 + b)) * (0.35 + 0.65 * fract(kind.x * 91.0));

  // The globe leans towards the pointer.
  float cx = cos(tilt.x), sx = sin(tilt.x), cy = cos(tilt.y), sy = sin(tilt.y);
  p = vec3(p.x * cx + p.z * sx, p.y, p.z * cx - p.x * sx);
  p = vec3(p.x, p.y * cy - p.z * sy, p.y * sy + p.z * cy);
  float near = 1.0 / (1.0 - p.z * 0.55 * (1.0 - w.x));
  vec2 at = p.xy * near;

  vec2 away = at - hand.xy;
  float far = max(length(away), 0.0001);
  at += away / far * pow(max(0.0, 1.0 - far / 0.13), 2.0) * 0.06 * hand.z;

  float isWay = step(0.0, kind.y);
  float shade = clamp(g.z * 6.0, 0.0, 1.0) * (0.38 + 0.6 * clamp(g.z, 0.0, 1.0));
  float solid = mix(mix(1.0, shade, w.x), step(kind.y, drawn) * step(0.0, g.z) * pow(w.x, 3.0), isWay);
  solid *= 1.0 - w.y * smoothstep(0.55, 1.0, leave);
  float outline = step(0.1, month.z) * (1.0 - day);
  solid *= 1.0 - w.y * outline * (1.0 - smoothstep(0.35, 0.9, gone));
  look = vec4(solid, clamp(gold, -1.0, 1.0), isWay, 1.0);
  gl_Position = vec4(at * 2.0, 0.0, 1.0);
  gl_PointSize = unit * kind.z * near * mix(1.4, 1.0, max(w.x, isWay));
}`;
const FRAGMENT = `
precision mediump float;
uniform vec3 dot_, gold_, blue_, way_;
varying vec4 look;
void main() {
  float edge = 1.0 - smoothstep(0.32, 0.5, length(gl_PointCoord - 0.5));
  float a = look.x * edge;
  gl_FragColor = vec4(mix(mix(mix(dot_, gold_, max(look.y, 0.0)), blue_, max(-look.y, 0.0)), way_, look.z) * a, a);
}`;
const COLOURS = {
  dark: { dot_: [0.79, 0.83, 1], gold_: [1, 0.81, 0.29], blue_: [0.25, 0.58, 1], way_: [1, 1, 1] },
  light: { dot_: [0.2, 0.25, 0.37], gold_: [0.88, 0.6, 0], blue_: [0, 0.37, 0.73], way_: [0.12, 0.28, 0.9] },
};

/** One row for each dot: its place on the globe, in each picture, and what kind it is. */
function rows() {
  const out: number[] = [];
  land.forEach((g, i) => {
    out.push(...g);
    for (const picture of pictures) out.push(picture[i].x, picture[i].y, picture[i].mark ?? 0);
    out.push((i * 0.618034) % 1, -1, 1);
  });
  // The way from Kisaran to Taipei, lifted off the ground in the middle, with a larger dot at each end.
  const [from, to] = [place(2.984, 99.616), place(25.033, 121.565)];
  for (let i = 0; i <= 240; i++) {
    const t = i / 240;
    const p = from.map((v, n) => v + (to[n] - v) * t);
    const lift = (1 + 0.09 * Math.sin(Math.PI * t)) / Math.hypot(...p);
    out.push(...(p.map((v) => v * lift) as Point), 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, t, i === 0 ? 4.6 : i === 240 ? 6.4 : 1.7);
  }
  return new Float32Array(out);
}
const PARTS = ["globe", "month", "symbol", "tick", "question", "kind"];

/** One set of dots that forms the picture for each fact, starting with the globe. */
export default function Dots({ scene, caption }: { scene: number; caption: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const mode = useTheme();
  const wanted = useRef({ scene, mode });
  const redraw = useRef(() => {});

  useEffect(() => {
    wanted.current = { scene, mode };
    redraw.current();
  }, [scene, mode]);

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl", { antialias: false, depth: false });
    if (!gl) return; // The glow behind the globe remains.
    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    const data = rows();
    const count = data.length / (PARTS.length * 3);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    PARTS.forEach((name, i) => {
      const at = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(at);
      gl.vertexAttribPointer(at, 3, gl.FLOAT, false, PARTS.length * 12, i * 12);
    });
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const u = Object.fromEntries(["early", "late", "ask", "gone", "hand", "tilt", "spin", "drawn", "unit", "time", "dot_", "gold_", "blue_", "way_"].map((name) => [name, gl.getUniformLocation(program, name)]));

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Springs: each value heads for its goal and can change its mind on the way, so a new choice never has to wait.
    const early = [1, 0, 0, 0];
    const late = [1, 0, 0, 0];
    const speed = { early: [0, 0, 0, 0], late: [0, 0, 0, 0] };
    const spring = (value: number[], pace: number[], goal: number, stiff: number, dt: number) => {
      for (let i = 0; i < 4; i++) {
        pace[i] += (((i === goal ? 1 : 0) - value[i]) * stiff * stiff - 2 * stiff * pace[i]) * dt;
        value[i] += pace[i] * dt;
      }
    };
    // The tick and the question mark take turns, and the three days leave once the calendar has formed.
    const ask = [0, 0];
    const askSpeed = [0, 0];
    let shown = 0;
    let since = 0;
    let gone = -2;
    const hand = { x: 0, y: 0, on: false, push: 0 };
    const lean = { x: 0, y: 0, toX: 0, toY: 0 };
    let turn = 0;
    let held: number | null = null;

    const draw = (time: number, dt: number) => {
      const goal = wanted.current.scene;
      since = goal === shown ? since + dt : 0;
      shown = goal;
      if (goal === 1) gone = still ? -0.1 : gone + dt;
      else if (early[1] < 0.02) gone = -2;
      const doubting = still || (goal === 3 && since % 4.8 > 2.2);
      if (still) {
        for (let i = 0; i < 4; i++) early[i] = late[i] = i === goal ? 1 : 0;
      } else {
        // Small steps keep the springs steady on a slow frame.
        for (let left = dt; left > 0; left -= 0.008) {
          spring(early, speed.early, goal, 9, Math.min(left, 0.008));
          spring(late, speed.late, goal, 5.5, Math.min(left, 0.008));
          for (const [i, stiff] of [[0, 9], [1, 5.5]]) {
            askSpeed[i] += (((doubting ? 1 : 0) - ask[i]) * stiff * stiff - 2 * stiff * askSpeed[i]) * Math.min(left, 0.008);
            ask[i] += askSpeed[i] * Math.min(left, 0.008);
          }
        }
      }
      const soft = 1 - Math.exp(-dt * 7);
      hand.push += ((hand.on && held === null ? 1 : 0) - hand.push) * soft;
      lean.x += (lean.toX - lean.x) * soft;
      lean.y += (lean.toY - lean.y) * soft;
      if (held === null) turn *= Math.exp(-dt * 0.9);
      const enter = still ? 0 : (1 - Math.min(1, time / 2)) ** 3;
      const sway = still ? 0 : 1 - enter;

      gl.uniform4fv(u.early, early);
      gl.uniform4fv(u.late, late);
      gl.uniform2f(u.ask, still ? 1 : ask[0], still ? 1 : ask[1]);
      gl.uniform1f(u.gone, gone);
      gl.uniform3f(u.hand, hand.x, hand.y, hand.push);
      // Only the globe turns and leans. The other pictures are flat, so they hold still.
      gl.uniform2f(u.tilt, lean.x * early[0], lean.y * early[0]);
      gl.uniform1f(u.spin, turn + enter * 2.6 + Math.sin(time * 0.25) * 0.28 * sway);
      gl.uniform1f(u.drawn, still ? 1 : Math.min(1, Math.max(0, time - 1.4) / 1.1));
      gl.uniform1f(u.time, still ? 0 : time);
      for (const [name, value] of Object.entries(COLOURS[wanted.current.mode])) gl.uniform3fv(u[name], value);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, count);
    };

    let frame = 0;
    let last = 0;
    let time = 0;
    const loop = (ms: number) => {
      // Time stops while the dots are off screen, so nothing jumps on the way back.
      const dt = last ? Math.min(0.1, (ms - last) / 1000) : 0;
      last = ms;
      time += dt;
      draw(time, dt);
      frame = requestAnimationFrame(loop);
    };
    redraw.current = () => { if (still) draw(0, 0); };

    const move = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      hand.x = (e.clientX - box.x) / box.width - 0.5;
      hand.y = 0.5 - (e.clientY - box.y) / box.height;
      hand.on = !still && e.pointerType === "mouse" && Math.hypot(hand.x, hand.y) < 0.55;
      if (!still && e.pointerType === "mouse") {
        lean.toX = Math.max(-1, Math.min(1, hand.x)) * 0.28;
        lean.toY = Math.max(-1, Math.min(1, hand.y)) * 0.2;
      }
      if (held === null) return;
      turn += (e.clientX - held) / (box.width * 0.4);
      held = e.clientX;
      redraw.current();
    };
    // Drag to turn the globe. After letting go it drifts back, so both cities return to view.
    const down = (e: PointerEvent) => { held = e.clientX; canvas.setPointerCapture(e.pointerId); };
    const up = () => { held = null; };
    const watch = new AbortController();
    const hero = canvas.closest<HTMLElement>(".hero")!;
    hero.addEventListener("pointermove", move, { signal: watch.signal });
    hero.addEventListener("pointerleave", () => { hand.on = false; lean.toX = lean.toY = 0; }, { signal: watch.signal });
    canvas.addEventListener("pointerdown", down, { signal: watch.signal });
    canvas.addEventListener("pointerup", up, { signal: watch.signal });
    canvas.addEventListener("pointercancel", up, { signal: watch.signal });

    const resize = new ResizeObserver(() => {
      const sharp = Math.min(devicePixelRatio || 1, 2);
      canvas.width = canvas.height = Math.round(canvas.offsetWidth * sharp);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(u.unit, Math.max(2.2 * sharp, canvas.width * 0.0056));
      draw(time, 0);
    });
    resize.observe(canvas);
    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(loop);
    });
    visible.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      visible.disconnect();
      resize.disconnect();
      watch.abort();
    };
  }, []);

  return (
    <div className={scene === 0 ? "globe glow" : "globe"}>
      <canvas ref={ref} role="img" aria-label={`Dots forming a picture: ${caption}`} />
      <p aria-hidden="true" key={caption}>{caption}</p>
    </div>
  );
}
