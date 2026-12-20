"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { why } from "@/content/why";
import SectionLabel from "@/components/ui/SectionLabel";

export default function WhyUs() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useTransform(scrollYProgress, [0.15, 0.55], [0, 1], { clamp: true });
  const axMv = useTransform(p, [0, 1], [90, 150]);
  const bxMv = useTransform(p, [0, 1], [310, 250]);
  const labelMv = useTransform(p, [0.7, 1], [0, 1]);
  const ax = reduce ? 150 : axMv;
  const bx = reduce ? 250 : bxMv;
  const label = reduce ? 1 : labelMv;

  return (
    <section ref={ref} id="why-us" className="border-t border-white/5 px-5 py-28 md:px-8 md:py-40">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-12">
        <div className="self-start lg:sticky lg:top-28 lg:col-span-5">
          <SectionLabel index="04" label="Why choose us" />
          <h2 className="mt-6 font-display text-[clamp(2.2rem,4.6vw,4.25rem)] font-semibold uppercase leading-[0.95] tracking-[-0.035em]">
            Creativity meets strategy. <span className="text-accent">Results follow.</span>
          </h2>
          <svg viewBox="0 0 400 260" role="img" aria-label="Two circles, creativity and strategy, overlapping to form results" className="mt-12 h-auto w-full max-w-md">
            <defs><clipPath id="clip-a"><motion.circle cx={ax} cy={120} r={100} /></clipPath></defs>
            <motion.circle cx={bx} cy={120} r={100} fill="#c8ff3d" clipPath="url(#clip-a)" />
            <motion.circle cx={ax} cy={120} r={100} fill="none" stroke="rgba(241,238,231,.55)" />
            <motion.circle cx={bx} cy={120} r={100} fill="none" stroke="rgba(241,238,231,.55)" />
            <motion.text x={200} y={124} textAnchor="middle" fontSize="11" letterSpacing="2" fill="#0a0a0b" style={{ opacity: label, fontFamily: "var(--font-geist-mono), monospace" }}>RESULTS</motion.text>
            <text x={10} y={250} fontSize="11" letterSpacing="2" fill="#8d8d93" style={{ fontFamily: "var(--font-geist-mono), monospace" }}>CREATIVITY</text>
            <text x={390} y={250} textAnchor="end" fontSize="11" letterSpacing="2" fill="#8d8d93" style={{ fontFamily: "var(--font-geist-mono), monospace" }}>STRATEGY</text>
          </svg>
        </div>

        <ol className="lg:col-span-7 lg:pl-8">
          {why.map((w, i) => (
            <motion.li key={w.title}
              initial={reduce ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="group relative grid grid-cols-[3rem_1fr] gap-4 border-t border-white/10 py-9 last:border-b">
              <span aria-hidden className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-out-expo group-hover:scale-x-100" />
              <span className="pt-2 font-mono text-xs text-mute">0{i + 1}</span>
              <div>
                <h3 className="font-display text-2xl font-medium tracking-tight md:text-4xl">{w.title}</h3>
                <p className="mt-3 max-w-md text-bone/60">{w.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
