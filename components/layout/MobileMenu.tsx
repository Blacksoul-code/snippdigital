"use client";
import { useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { nav, site } from "@/content/site";
import { useDialogA11y } from "@/lib/use-dialog-a11y";

type Props = { open: boolean; onClose: () => void; active: string; base: string };

export default function MobileMenu({ open, onClose, active, base }: Props) {
  const panel = useRef<HTMLDivElement>(null);
  useDialogA11y(panel, open, onClose);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panel} id="mobile-menu" role="dialog" aria-modal="true" aria-label="Site menu"
          className="fixed inset-0 z-50 flex flex-col bg-ink/95 px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-5 backdrop-blur-xl md:hidden"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-xl font-semibold tracking-tight">{site.name}</span>
            <button onClick={onClose} aria-label="Close menu" className="grid size-11 place-items-center rounded-full border border-white/15">
              <X size={20} />
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-14 flex flex-1 flex-col gap-1">
            {nav.map((item, i) => (
              <motion.a
                key={item.href} href={`${base}${item.href}`} onClick={onClose}
                aria-current={active === item.href.slice(1) ? "page" : undefined}
                className="flex items-baseline gap-4 border-b border-white/10 py-4 font-display text-4xl font-medium tracking-tight aria-[current=page]:text-accent"
                initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="font-mono text-xs text-mute">0{i + 1}</span>
                {item.label}
              </motion.a>
            ))}
          </nav>

          <a href={`${base}#contact`} onClick={onClose}
             className="mt-8 flex h-14 items-center justify-center gap-2 rounded-full bg-accent font-medium text-ink">
            Let&apos;s Talk <ArrowUpRight size={18} />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
