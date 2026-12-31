import { useEffect, useRef, useState } from "react";

/** Counts up once when it comes into view. Screen readers and reduced motion get the final number straight away. */
export default function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(to);
  const places = String(to).split(".")[1]?.length ?? 0;
  const show = (v: number) => v.toLocaleString("en", { minimumFractionDigits: places, maximumFractionDigits: places });
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, Math.max(0, now - start) / 1400);
        setN(to * (1 - (1 - t) ** 4));
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }, { threshold: 0.4 });
    seen.observe(ref.current!);
    return () => { seen.disconnect(); cancelAnimationFrame(frame); };
  }, [to]);
  const final = show(to);
  // The hidden copy keeps the full width, so nothing moves while it counts.
  return <span ref={ref} className="count" role="img" aria-label={final}><i>{final}</i><b>{show(n)}</b></span>;
}
