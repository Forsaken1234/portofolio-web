import { useEffect, useState } from "react";

// The photo booth's steps with drawings in place of a camera, so it asks for no permission.
const POSES = ["/work/pose-1.jpg", "/work/pose-2.jpg"];
const FRAMES = [["White", "#ffffff"], ["Black", "#111111"], ["Dark red", "#5a0d12"], ["Navy", "#14204d"], ["Green", "#1f4a26"], ["Pink", "#fbe3f1"]];
const SLOTS = 3;

export default function Strip() {
  const [shots, setShots] = useState<(string | null)[]>(Array(SLOTS).fill(null));
  const [count, setCount] = useState(0);
  const [taken, setTaken] = useState(0);
  const [frame, setFrame] = useState(FRAMES[0]);
  const empty = shots.indexOf(null);

  useEffect(() => {
    if (count === 0) return;
    const t = setTimeout(() => {
      if (count > 1) return setCount(count - 1);
      setShots((s) => s.map((v, i) => (i === s.indexOf(null) ? POSES[taken % POSES.length] : v)));
      setTaken(taken + 1);
      setCount(0);
    }, 700);
    return () => clearTimeout(t);
  }, [count, taken]);

  return (
    <div className="play booth-play">
      <div className="strip" style={{ background: frame[1] }}>
        {shots.map((src, i) =>
          src ? (
            <button key={i} onClick={() => setShots(shots.map((v, k) => (k === i ? null : v)))} disabled={count > 0} aria-label={`Remove photo ${i + 1} and retake it`}>
              <img src={src} alt="" /><span aria-hidden="true">×</span>
            </button>
          ) : (
            <div key={i} className="slot">{count > 0 && i === empty ? count : i + 1}</div>
          )
        )}
      </div>
      <div>
        <h4>{empty < 0 ? "Pick a frame" : "Fill the strip"}</h4>
        <p className="sum" role="status">
          {count > 0 ? `Get ready: ${count}` : empty < 0 ? "Don’t like one? Press it to take it again." : `Photo ${empty + 1} of ${SLOTS}`}
        </p>
        <p className="actions">
          <button className="button" onClick={() => setCount(3)} disabled={count > 0 || empty < 0}>Take photo</button>
        </p>
        <div className="swatches" role="group" aria-label="Frame colour">
          {FRAMES.map((f) => (
            <button key={f[0]} style={{ background: f[1] }} aria-label={f[0]} aria-pressed={f === frame} onClick={() => setFrame(f)} />
          ))}
        </div>
        <p className="small">Drawings only. The real one uses your camera.</p>
      </div>
    </div>
  );
}
