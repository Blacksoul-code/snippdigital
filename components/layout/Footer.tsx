import Link from "next/link";
import { ArrowUpRight, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { nav, site } from "@/content/site";
import { services } from "@/content/services";
import { socials } from "@/content/socials";

const icons = { Instagram, LinkedIn: Linkedin, YouTube: Youtube, Facebook } as const;
const heading = "mb-5 font-mono text-xs uppercase tracking-[0.2em] text-mute";
const link = "inline-flex min-h-8 items-center text-bone/70 transition-colors hover:text-accent";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 px-5 pb-8 pt-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="font-display text-2xl font-semibold tracking-tight">
              {site.name}<span className="text-accent">.</span>
            </Link>
            <p className="mt-5 max-w-xs text-bone/60">
              A digital growth studio for brand, content, performance marketing, SEO and web.
            </p>
            <a href={`mailto:${site.email}`} className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-bone transition-colors hover:text-accent">
              {site.email} <ArrowUpRight size={16} />
            </a>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h2 className={heading}>Navigate</h2>
              <ul className="space-y-2">
                {nav.map((n) => <li key={n.href}><Link href={`/${n.href}`} className={link}>{n.label}</Link></li>)}
              </ul>
            </div>
            <div>
              <h2 className={heading}>Services</h2>
              <ul className="space-y-2">
                {services.map((s) => <li key={s.id}><Link href="/#services" className={link}>{s.title}</Link></li>)}
              </ul>
            </div>
            <div>
              <h2 className={heading}>Follow</h2>
              <ul className="space-y-2">
                {socials.map((s) => {
                  const Icon = icons[s.label];
                  return (
                    <li key={s.label}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className={`${link} gap-2`}>
                        <Icon size={16} aria-hidden /> {s.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </nav>
        </div>

<p
  aria-hidden
  data-text={site.name}
  className="mt-20 select-none font-display text-[clamp(3rem,15vw,15rem)] font-semibold leading-none tracking-tighter text-white/4 before:content-[attr(data-text)]"
/>

        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-mute sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <ul className="flex gap-6">
            <li><Link href="/privacy" className={link}>Privacy Policy</Link></li>
            <li><Link href="/terms" className={link}>Terms &amp; Conditions</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
