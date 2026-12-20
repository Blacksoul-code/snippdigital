"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { services } from "@/content/services";
import SectionLabel from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function Services() {
  const [active, setActive] = useState(0);
  const current = services[active];
  const Icon = current.icon;

  return (
    <section id="services" className="border-t border-white/5 px-5 py-28 md:px-8 md:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionLabel index="02" label="Services" />
        <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,4.6vw,4rem)] font-semibold leading-[0.98] tracking-[-0.03em]">
          Everything your brand needs to grow. <span className="text-mute">One partner.</span>
        </h2>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <ul className="border-t border-white/10">
            {services.map((s, i) => {
              const open = i === active;
              return (
                <li key={s.id} className="border-b border-white/10">
                  <button
                    type="button" aria-expanded={open} aria-controls={`svc-${s.id}`}
                    onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}
                    className="group flex w-full items-baseline gap-4 py-6 text-left md:gap-6"
                  >
                    <span className="font-mono text-xs text-mute">0{i + 1}</span>
                    <span className={cn(
                      "flex-1 font-display text-2xl font-medium tracking-tight transition-all duration-500 ease-out-expo md:text-4xl",
                      open ? "translate-x-2 text-bone" : "text-mute group-hover:text-bone"
                    )}>{s.title}</span>
                    <Plus size={22} aria-hidden className={cn("shrink-0 self-center transition-transform duration-500", open ? "rotate-45 text-accent" : "text-mute")} />
                  </button>

                  {/* Mobile: inline accordion. Desktop uses the preview panel, so the list never shifts under the cursor. */}
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={`svc-${s.id}`} className="overflow-hidden lg:hidden"
                        initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: EASE }}
                      >
                        <div className="pb-7 pl-8 pr-2">
                          <p className="text-bone/70">{s.blurb}</p>
                          <a href="#contact" className="mt-5 inline-flex h-11 items-center gap-1.5 text-sm font-medium text-accent">
                            Learn more <ArrowUpRight size={16} />
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:block">
            <div className="sticky top-28 overflow-hidden rounded-3xl border border-white/10 bg-charcoal p-9">
              <div aria-hidden className="pointer-events-none absolute -right-10 -top-10 size-72 rounded-full bg-[radial-gradient(closest-side,rgba(200,255,61,0.12),transparent)]" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id} aria-live="polite"
                  initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="relative"
                >
                  <Icon aria-hidden strokeWidth={1.25} className="absolute -right-6 -top-6 size-48 text-white/4" />
                  <div className="grid size-16 place-items-center rounded-2xl border border-white/10 bg-ink">
                    <Icon aria-hidden strokeWidth={1.5} className="size-7 text-accent" />
                  </div>
                  <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-mute">0{active + 1} / 08</p>
                  <h3 className="mt-3 font-display text-3xl font-medium tracking-tight">{current.title}</h3>
                  <p className="mt-4 text-bone/70">{current.blurb}</p>
                  <ul className="mt-7 space-y-3 border-t border-white/10 pt-7">
                    {current.deliverables.map((d) => (
                      <li key={d} className="flex items-center gap-3 text-sm text-bone/80">
                        <Check size={16} aria-hidden className="text-accent" /> {d}
                      </li>
                    ))}
                  </ul>
                  <a href="#contact" className="mt-8 inline-flex h-12 items-center gap-2 rounded-full border border-white/20 px-6 text-sm font-medium transition-colors hover:border-accent hover:text-accent">
                    Learn more <ArrowUpRight size={16} />
                  </a>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
