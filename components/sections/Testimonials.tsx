"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { testimonials } from "@/content/testimonials";
import SectionLabel from "@/components/ui/SectionLabel";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const initials = (name: string) => name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();

export default function Testimonials() {
  const [i, setI] = useState(0);
  const total = testimonials.length;
  const t = testimonials[i];
  const go = (n: number) => setI((n + total) % total);

  return (
    <section id="testimonials" className="border-t border-white/5 px-5 py-28 md:px-8 md:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionLabel index="07" label="Testimonials" />
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <figure aria-live="polite" className="relative min-h-80 lg:col-span-9">
            <span aria-hidden className="absolute -top-6 left-0 font-display text-9xl leading-none text-accent">“</span>
            <AnimatePresence mode="wait">
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: EASE }} className="pt-14">
                <blockquote className="font-display text-2xl font-medium leading-snug tracking-tight md:text-4xl">{t.quote}</blockquote>
                <figcaption className="mt-10 flex flex-wrap items-center gap-4">
                  {t.image ? (
                    <Image src={t.image} alt={`${t.name}, ${t.company}`} width={48} height={48} className="size-12 rounded-full object-cover" />
                  ) : (
                    <span aria-hidden className="grid size-12 place-items-center rounded-full border border-white/15 font-mono text-xs">{initials(t.name)}</span>
                  )}
                  <span>
                    <span className="block font-medium">{t.name}</span>
                    <span className="block text-sm text-mute">{t.role}, {t.company}</span>
                  </span>
                  {t.placeholder && (
                    <span className="rounded-full border border-accent/40 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-accent">Placeholder</span>
                  )}
                </figcaption>
              </motion.div>
            </AnimatePresence>
          </figure>

          <div className="flex items-center gap-4 lg:col-span-3 lg:flex-col lg:items-start lg:justify-end">
            <p className="font-mono text-xs text-mute"><span className="text-bone">0{i + 1}</span> / 0{total}</p>
            <div className="flex gap-3">
              <button type="button" onClick={() => go(i - 1)} aria-label="Previous testimonial"
                className="grid size-12 place-items-center rounded-full border border-white/15 transition-colors hover:border-accent hover:text-accent"><ArrowLeft size={18} /></button>
              <button type="button" onClick={() => go(i + 1)} aria-label="Next testimonial"
                className="grid size-12 place-items-center rounded-full border border-white/15 transition-colors hover:border-accent hover:text-accent"><ArrowRight size={18} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
