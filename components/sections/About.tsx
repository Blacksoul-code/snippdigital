"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { about } from "@/content/about";
import SectionLabel from "@/components/ui/SectionLabel";

function Word({ word, range, progress, accent }: { word: string; range: [number, number]; progress: MotionValue<number>; accent: boolean }) {
  const opacity = useTransform(progress, range, [0.4, 1]);
  return (
    <>
      <motion.span style={{ opacity }} className={`inline-block ${accent ? "text-accent" : ""}`}>{word}</motion.span>{" "}
    </>
  );
}

function GrowthLine() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.4"] });
  const draw = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <div ref={ref} className="relative mt-12">
      <svg viewBox="0 0 400 160" role="img" aria-label="Illustrative rising line" className="h-auto w-full max-w-md overflow-visible">
        <path d="M0 150H400" stroke="rgba(255,255,255,.12)" />
        <motion.path
          d="M0 140 C60 140 80 100 140 100 S220 70 270 50 S360 20 400 10"
          fill="none"
          stroke="#c8ff3d"
          strokeWidth="2"
          strokeLinecap="round"
          style={reduce ? undefined : { pathLength: draw }}
        />
        <circle cx="400" cy="10" r="5" fill="#c8ff3d" />
      </svg>
      <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Illustration only</p>
    </div>
  );
}

export default function About() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.55"] });
  const words = about.headline.split(" ");

  return (
    <section id="about" className="px-5 py-28 md:px-8 md:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionLabel index="01" label="About" />
        <h2 ref={ref} className="relative mt-6 max-w-6xl font-display text-[clamp(2.2rem,6vw,5.5rem)] font-semibold uppercase leading-[0.95] tracking-[-0.035em]">
          {reduce
            ? about.headline
            : words.map((w, i) => {
                const start = (i / words.length) * 0.8;
                return <Word key={i} word={w} range={[start, start + 0.2]} progress={scrollYProgress} accent={w === about.accentWord} />;
              })}
        </h2>

        <div className="mt-20 grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="space-y-6 text-lg leading-relaxed text-bone/70">
              {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
            <GrowthLine />
          </div>

          <ul className="lg:col-span-7 lg:pl-10">
            {about.principles.map((p, i) => (
              <motion.li
                key={p.title}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: i * 0.08, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="group relative border-t border-white/10 py-8 last:border-b"
              >
                <span aria-hidden className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-out-expo group-hover:scale-x-100" />
                <div className="flex gap-6">
                  <span className="font-mono text-xs text-mute">0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-2xl font-medium tracking-tight md:text-3xl">{p.title}</h3>
                    <p className="mt-3 max-w-md text-bone/60">{p.text}</p>
                  </div>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>

        <dl className="mt-24 grid gap-10 border-t border-white/10 pt-12 sm:grid-cols-3">
          {about.highlights.map((h) => (
            <div key={h.label}>
              <dt className="font-display text-7xl font-semibold tracking-tighter text-accent md:text-8xl">{h.value}</dt>
              <dd className="mt-3 max-w-[16rem] text-sm text-mute">{h.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
