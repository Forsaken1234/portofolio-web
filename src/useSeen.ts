import { useEffect, useRef, useState } from "react";

/** Turns true once, when enough of the element is on screen. */
export default function useSeen<T extends Element>(options: IntersectionObserverInit) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  const { threshold, rootMargin } = options;
  useEffect(() => {
    const watch = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      watch.disconnect();
      setSeen(true);
    }, { threshold, rootMargin });
    watch.observe(ref.current!);
    return () => watch.disconnect();
  }, [threshold, rootMargin]);
  return [ref, seen] as const;
}
