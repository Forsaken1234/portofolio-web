import { useEffect, useRef } from "react";
import createGlobe from "cobe";

const MEDAN: [number, number] = [3.595, 98.672];
const TAIPEI: [number, number] = [25.033, 121.565];
// The rotation that puts longitude 116°E, between the two cities, at the centre.
const CENTRE = 1.5 * Math.PI - (116 * Math.PI) / 180;

export default function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    const arc = (progress: number) => [{ from: MEDAN, to: TAIPEI, progress }];

    let globe: ReturnType<typeof createGlobe>;
    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: ratio,
        width: canvas.offsetWidth,
        height: canvas.offsetWidth,
        phi: CENTRE,
        theta: 0.22,
        dark: 1,
        diffuse: 1.3,
        mapSamples: 18000,
        mapBrightness: 7,
        baseColor: [0.32, 0.42, 1],
        markerColor: [1, 1, 1],
        glowColor: [0.12, 0.17, 0.4],
        markers: [
          { location: MEDAN, size: 0.035 },
          { location: TAIPEI, size: 0.05 },
        ],
        arcs: arc(1),
        arcColor: [1, 1, 1],
        arcWidth: 0.9,
        arcHeight: 0.28,
      });
    } catch {
      return; // No WebGL: the glow behind the globe remains.
    }

    // Drag to turn it. After letting go it drifts back, so both cities return to view.
    let turn = 0;
    let held: number | null = null;
    const down = (e: PointerEvent) => {
      held = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (held === null) return;
      turn += (e.clientX - held) / (canvas.offsetWidth * 0.4);
      held = e.clientX;
      if (still) globe.update({ phi: CENTRE + turn });
    };
    const up = () => {
      held = null;
    };
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);

    let frame = 0;
    let start = 0;
    const draw = (now: number) => {
      start ||= now;
      const t = (now - start) / 1000;
      // Turn into place, then sway so both cities stay in view.
      const enter = Math.pow(1 - Math.min(t / 2.4, 1), 3);
      if (held === null) turn *= 0.985;
      globe.update({
        phi: CENTRE + turn - enter * 2.6 + Math.sin(t * 0.25) * 0.28 * (1 - enter),
        arcs: arc(Math.min(Math.max((t - 1.8) / 1.4, 0), 1)),
      });
      frame = requestAnimationFrame(draw);
    };

    // Only animate while the globe is on screen.
    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(draw);
    });
    visible.observe(canvas);
    const resize = new ResizeObserver(() =>
      globe.update({ width: canvas.offsetWidth, height: canvas.offsetWidth })
    );
    resize.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      visible.disconnect();
      resize.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      globe.destroy();
    };
  }, []);

  return (
    <div className="globe">
      <canvas ref={ref} role="img" aria-label="Globe with an arc from Medan, Indonesia to Taipei, Taiwan" />
    </div>
  );
}
