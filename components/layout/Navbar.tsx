"use client";
import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu } from "lucide-react";
import { nav, site } from "@/content/site";
import { cn } from "@/lib/utils";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const base = onHome ? "" : "/"; // on /privacy etc., anchors must point back to the home page
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section = the one crossing the viewport's middle band (home page only).
  useEffect(() => {
    if (!onHome) { setActive(""); return; }
    setActive("home");
    const els = nav.map((n) => document.getElementById(n.href.slice(1))).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [onHome]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-[max(1rem,env(safe-area-inset-top))]">
        <div className={cn(
          "flex w-full max-w-5xl items-center justify-between rounded-full border py-2 pl-5 pr-2 transition-all duration-500",
          scrolled || !onHome ? "border-white/10 bg-ink/60 shadow-[0_8px_32px_rgba(0,0,0,.35)] backdrop-blur-xl" : "border-transparent bg-transparent"
        )}>
          <a href={`${base}#home`} className="font-display text-lg font-semibold tracking-tight" aria-label={`${site.name}, home`}>
            {site.name}<span className="text-accent">.</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {nav.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <a key={item.href} href={`${base}${item.href}`} aria-current={isActive ? "page" : undefined}
                   className={cn("group relative rounded-full px-3.5 py-2 text-sm transition-colors",
                     isActive ? "text-bone" : "text-mute hover:text-bone")}>
                  {item.label}
                  <span className={cn("absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-500 ease-out-expo",
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50")} />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a href={`${base}#contact`} className="hidden h-11 items-center gap-1.5 rounded-full bg-accent px-5 text-sm font-medium text-ink transition-transform hover:scale-[1.03] active:scale-95 md:inline-flex">
              Let&apos;s Talk <ArrowUpRight size={16} />
            </a>
            <button onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu"
                    className="grid size-11 place-items-center rounded-full border border-white/15 md:hidden">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={close} active={active} base={base} />
    </>
  );
}
