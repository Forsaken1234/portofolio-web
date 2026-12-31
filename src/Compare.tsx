import { useState } from "react";

// The two images are cropped from the study notebook's own output.
export default function Compare() {
  const [at, setAt] = useState(50);
  const [diff, setDiff] = useState(false);
  return (
    <div className="comparison">
      <div className={diff ? "compare diff" : "compare"}>
        <img src="/work/malware-before.png" width="364" height="364" alt="Grayscale image of a malware file, with noisy texture above horizontal bands" />
        <img
          src="/work/malware-after.png" width="364" height="364"
          alt="The same image after the attack, which looks almost identical"
          style={diff ? undefined : { clipPath: `inset(0 0 0 ${at}%)` }}
        />
        {!diff && (
          <>
            <i style={{ left: `${at}%` }} aria-hidden="true" />
            <input
              type="range" min={0} max={100} value={at} onChange={(e) => setAt(Number(e.target.value))}
              aria-label="Move the line between the original and the attacked image" aria-valuetext={`${at}% original`}
            />
          </>
        )}
      </div>
      {diff ? (
        <p className="legend">Every pixel the attack changed, made brighter so you can see it.</p>
      ) : (
        <p className="legend ends"><span>Original: read as family 12, correct</span><span>Attacked: read as family 4, wrong</span></p>
      )}
      <p className="actions">
        <button className="button quiet" onClick={() => setDiff(!diff)}>{diff ? "Back to the comparison" : "Show what changed"}</button>
      </p>
    </div>
  );
}
