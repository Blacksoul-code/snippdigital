import type { CSSProperties, ReactNode } from "react";

/** Masked line-by-line reveal, driven by CSS so it runs before JavaScript hydrates. */
export default function TextReveal({ lines, delay = 0 }: { lines: ReactNode[]; delay?: number }) {
  return (
    <>
      {lines.map((line, i) => (
        <span key={i} className="mb-[0.1em] block overflow-hidden pb-[0.1em]">
          <span className="reveal-line block" style={{ "--d": `${delay + i * 0.06}s` } as CSSProperties}>
            {line}
          </span>
        </span>
      ))}
    </>
  );
}