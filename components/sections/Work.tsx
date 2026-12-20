"use client";
import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { projects, type Project } from "@/content/projects";
import ProjectVisual from "@/components/ui/ProjectVisual";
import SectionLabel from "@/components/ui/SectionLabel";
import { useDialogA11y } from "@/lib/use-dialog-a11y";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  useDialogA11y(panelRef, true, onClose);

  return (
    <motion.div className="fixed inset-0 z-50 flex items-end justify-center md:items-center md:p-8"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <button aria-label="Close" tabIndex={-1} onClick={onClose} className="absolute inset-0 cursor-default bg-ink/80 backdrop-blur-sm" />
      <motion.div ref={panelRef} role="dialog" aria-modal="true" aria-labelledby="project-title" data-lenis-prevent
        className="relative max-h-[92svh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-white/10 bg-charcoal md:rounded-3xl"
        initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 24, opacity: 0 }} transition={{ duration: 0.5, ease: EASE }}>
        <div className="relative aspect-16/9 overflow-hidden"><ProjectVisual p={project} /></div>
        <button onClick={onClose} aria-label="Close project"
          className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-ink/70 backdrop-blur"><X size={18} /></button>
        <div className="p-7 md:p-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-mute">{project.category}</p>
          <h3 id="project-title" className="mt-3 font-display text-3xl font-medium tracking-tight md:text-4xl">{project.name}</h3>
          <p className="mt-4 max-w-xl text-bone/70">{project.description}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {project.services.map((s) => <li key={s} className="rounded-full border border-white/15 px-3.5 py-1.5 text-sm text-bone/80">{s}</li>)}
          </ul>
          <p className="mt-6 text-sm text-mute">Sample project: replace with a real case study before launch.</p>
          <a href="#contact" onClick={onClose}
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-medium text-ink">
            Start a similar project <ArrowUpRight size={16} />
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Work() {
  const reduce = useReducedMotion();
  const [selected, setSelected] = useState<Project | null>(null);
  const close = useCallback(() => setSelected(null), []);

  return (
    <section id="work" className="border-t border-white/5 px-5 py-28 md:px-8 md:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionLabel index="03" label="Our Work" />
        <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,4.6vw,4rem)] font-semibold leading-[0.98] tracking-[-0.03em]">
          Selected work. <span className="text-mute">Built to be seen.</span>
        </h2>

        <div className="mt-16 grid gap-x-8 gap-y-16 lg:grid-cols-12">
          {projects.map((p) => (
            <motion.article key={p.id} className={cn("group", p.layout)}
              initial={reduce ? false : { opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.9, ease: EASE }}>
              <button type="button" aria-haspopup="dialog" onClick={() => setSelected(p)} className="block w-full text-left">
                <div className={cn("relative overflow-hidden rounded-2xl bg-charcoal", p.aspect)}>
                  <div className="absolute inset-0 transition-transform duration-1000 ease-out-expo group-hover:scale-105"><ProjectVisual p={p} /></div>
                  <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] backdrop-blur">Sample project</span>
                  <span className="absolute bottom-4 right-4 inline-flex h-11 items-center gap-1.5 rounded-full bg-accent px-5 text-sm font-medium text-ink transition-all duration-500 lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-visible:translate-y-0 lg:group-focus-visible:opacity-100">
                    View Project <ArrowUpRight size={16} />
                  </span>
                </div>
                <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-mute">{p.category}</p>
                <h3 className="mt-2 font-display text-2xl font-medium tracking-tight md:text-3xl">{p.name}</h3>
                <p className="mt-2 max-w-md text-sm text-bone/60">{p.description}</p>
              </button>
            </motion.article>
          ))}
        </div>
      </div>
      <AnimatePresence>{selected && <ProjectDialog key={selected.id} project={selected} onClose={close} />}</AnimatePresence>
    </section>
  );
}
