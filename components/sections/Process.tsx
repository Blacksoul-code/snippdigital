"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { processSteps as steps } from "@/content/process";
import SectionLabel from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function Process() {
  const root = useRef<HTMLElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [pinned, setPinned] = useState(false); // desktop + motion allowed: pinned timeline. Otherwise: stacked list.
  const [active, setActive] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const update = () => setPinned(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Layout effect on purpose: GSAP wraps a pinned element in a "pin-spacer" div, so its cleanup
  // must run BEFORE React removes the <section>, or navigation throws a removeChild error.
  useLayoutEffect(() => {
    if (!pinned || !root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current, start: "top top", end: `+=${steps.length * 80}%`, pin: true, scrub: 0.5,
          onUpdate: (self) => setActive(Math.min(steps.length - 1, Math.floor(self.progress * steps.length))),
        },
      });
      tl.fromTo(line.current, { scaleY: 0 }, { scaleY: 1, ease: "none" });
      trigger.current = tl.scrollTrigger ?? null;
    }, root);
    return () => {
      ctx.revert();
      trigger.current = null;
    };
  }, [pinned]);

  const goTo = (i: number) => {
    const t = trigger.current;
    if (t) window.scrollTo({ top: t.start + (t.end - t.start) * ((i + 0.5) / steps.length) });
  };

  return (
    // One stable <section> in both modes: only its children change, so React never has to swap the pinned element.
    <section
      ref={root} id="process"
      className={cn("relative border-t border-white/5", pinned ? "h-svh overflow-hidden px-8" : "px-5 py-28 md:px-8")}
    >
      {pinned ? (
        <div className="mx-auto grid h-full max-w-7xl grid-cols-12 items-center gap-10 pt-20">
          <div className="col-span-7">
            <SectionLabel index="05" label="Process" />
            <h2 className="mt-4 font-display text-2xl font-medium tracking-tight text-mute">From first call to ongoing growth.</h2>
            <div aria-live="polite" className="relative mt-6 h-96">
              <AnimatePresence mode="wait">
                <motion.div key={active} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.4, ease: EASE }}>
                  <span className="block font-display text-[clamp(7rem,15vw,13rem)] font-semibold leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_rgba(200,255,61,0.7)]">
                    0{active + 1}
                  </span>
                  <h3 className="mt-2 font-display text-5xl font-medium tracking-tight">{steps[active].title}</h3>
                  <p className="mt-4 max-w-lg text-lg text-bone/70">{steps[active].text}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="relative col-span-5 border-l border-white/10 pl-8">
            <div ref={line} aria-hidden className="absolute -left-px top-0 h-full w-px origin-top bg-accent" style={{ transform: "scaleY(0)" }} />
            <ol className="space-y-2">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <button type="button" onClick={() => goTo(i)} aria-current={i === active ? "step" : undefined}
                    className={cn("flex w-full items-baseline gap-4 py-3 text-left transition-colors duration-500",
                      i === active ? "text-bone" : "text-mute hover:text-bone")}>
                    <span className="font-mono text-xs">0{i + 1}</span>
                    <span className="font-display text-xl tracking-tight">{s.title}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-7xl">
          <SectionLabel index="05" label="Process" />
          <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,6vw,3.5rem)] font-semibold leading-[0.98] tracking-[-0.03em]">
            From first call to ongoing growth.
          </h2>
          <ol className="mt-14 border-l border-white/10 pl-8">
            {steps.map((s, i) => (
              <motion.li key={s.title} className="relative pb-12 last:pb-0"
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.7, ease: EASE }}>
                <span aria-hidden className="absolute -left-9.5 top-1.5 size-3 rounded-full border border-accent bg-ink" />
                <p className="font-mono text-xs text-accent">0{i + 1}</p>
                <h3 className="mt-2 font-display text-2xl font-medium tracking-tight">{s.title}</h3>
                <p className="mt-2 max-w-md text-bone/60">{s.text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}