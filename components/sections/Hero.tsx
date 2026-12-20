"use client";
import dynamic from "next/dynamic";
import { useEffect, useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useSceneMode } from "@/lib/use-scene-mode";
import TextReveal from "@/components/ui/TextReveal";
import MagneticButton from "@/components/ui/MagneticButton";
import SceneFallback from "@/components/three/SceneFallback";

// Loaded only on the client, and only once the browser is idle, so text paints and responds first.
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false });

const d = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

export default function Hero() {
  const mode = useSceneMode();
  const reduce = useReducedMotion();
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const arm = () => {
      if ("requestIdleCallback" in window) window.requestIdleCallback(() => setArmed(true), { timeout: 2500 });
      else setTimeout(() => setArmed(true), 1200);
    };
    if (document.readyState === "complete") { arm(); return; }
    window.addEventListener("load", arm, { once: true });
    return () => window.removeEventListener("load", arm);
  }, []);

  return (
    <section id="home" className="relative isolate min-h-svh overflow-hidden">
      <SceneFallback />
      {armed && mode && mode !== "none" && <HeroScene mode={mode} />}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink via-ink/20 to-transparent" />

      <div className="pointer-events-none relative z-10 mx-auto flex min-h-svh max-w-7xl flex-col justify-end px-5 pb-28 pt-32 md:justify-center md:px-8 md:pb-20">
        <p className="fade-up mb-6 font-mono text-xs uppercase tracking-[0.2em] text-mute" style={d(0)}>
          <span className="mr-3 inline-block size-1.5 rounded-full bg-accent align-middle" />
          Digital growth studio
        </p>

        <h1 className="max-w-5xl font-display text-[clamp(2.1rem,5.6vw,5.5rem)] font-semibold uppercase leading-[0.92] tracking-[-0.035em]">
          <TextReveal
            delay={0}
            lines={[
              "We build digital",
              "experiences that",
              "move businesses",
              <span key="f" className="text-accent">forward.</span>,
            ]}
          />
        </h1>

        <p className="fade-up mt-7 max-w-xl text-base leading-relaxed text-bone/70 md:text-lg" style={d(0.1)}>
          We combine creative strategy, powerful branding, social media marketing, and cutting-edge web development to turn ambitious brands into market leaders.
        </p>

        <div className="fade-up mt-9 flex flex-col gap-3 sm:flex-row" style={d(0.15)}>
          <MagneticButton href="#contact">Let&apos;s Build Something</MagneticButton>
          <MagneticButton href="#work" variant="ghost">Explore Our Work</MagneticButton>
        </div>
      </div>

      <div aria-hidden className="absolute bottom-6 left-5 z-10 flex items-center gap-3 md:left-8">
        <span className="relative h-10 w-px overflow-hidden bg-white/15">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-accent"
            animate={reduce ? undefined : { y: ["-100%", "200%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Scroll</span>
      </div>
    </section>
  );
}