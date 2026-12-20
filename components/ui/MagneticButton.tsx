"use client";
import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = { href: string; children: ReactNode; variant?: "primary" | "ghost"; className?: string };

export default function MagneticButton({ href, children, variant = "primary", className }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  };
  const reset = () => { x.set(0); y.set(0); };

  return (
    <motion.a
      ref={ref} href={href} style={{ x: sx, y: sy }}
      onPointerMove={onMove} onPointerLeave={reset}
      className={cn(
        "group pointer-events-auto inline-flex h-14 items-center justify-center gap-2 rounded-full px-7 text-[15px] font-medium transition-colors",
        variant === "primary"
          ? "bg-accent text-ink hover:bg-bone"
          : "border border-white/20 text-bone hover:border-white/50 hover:bg-white/5",
        className
      )}
    >
      {children}
      <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </motion.a>
  );
}
