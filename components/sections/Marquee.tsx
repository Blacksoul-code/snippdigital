"use client";
import { useEffect, useRef, useState } from "react";
import { useAnimate, useReducedMotion } from "motion/react";
import { Pause, Play } from "lucide-react";
import { capabilities, platforms } from "@/content/marquee";

function Row({ items, dir, duration, big, paused }: { items: string[]; dir: 1 | -1; duration: number; big?: boolean; paused: boolean }) {
  const reduce = useReducedMotion();
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const ctl = useRef<ReturnType<typeof animate> | null>(null);

  useEffect(() => {
    if (reduce || !scope.current) return;
    ctl.current = animate(scope.current, { x: dir < 0 ? ["0%", "-50%"] : ["-50%", "0%"] }, { duration, ease: "linear", repeat: Infinity });
    return () => ctl.current?.stop();
  }, [animate, scope, dir, duration, reduce]);

  useEffect(() => {
    if (paused) ctl.current?.pause();
    else ctl.current?.play();
  }, [paused]);

  return (
    <div className="flex overflow-hidden mask-[linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
      <div ref={scope} className="flex w-max shrink-0">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            {items.map((item) => (
              <li key={item} className="flex items-center">
                <span className={big
                  ? "px-6 font-display text-4xl font-medium uppercase tracking-tight md:px-10 md:text-6xl"
                  : "px-6 font-mono text-xs uppercase tracking-[0.2em] text-mute md:px-10"}>
                  {item}
                </span>
                <span aria-hidden className="size-1.5 rounded-full bg-accent" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  return (
    <section aria-label="Capabilities and platforms" className="border-y border-white/5 py-10 md:py-14">
      {!reduce && (
        <div className="mx-auto mb-6 flex max-w-7xl justify-end px-5 md:px-8">
          <button type="button" onClick={() => setPaused((p) => !p)}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-4 font-mono text-[11px] uppercase tracking-[0.15em] text-mute transition-colors hover:text-bone">
            {paused ? <Play size={14} aria-hidden /> : <Pause size={14} aria-hidden />}
            {paused ? "Play" : "Pause"} scrolling text
          </button>
        </div>
      )}
      <div className="flex flex-col gap-6 md:gap-8">
        <Row items={capabilities} dir={-1} duration={50} big paused={paused} />
        <Row items={platforms} dir={1} duration={60} paused={paused} />
      </div>
    </section>
  );
}
