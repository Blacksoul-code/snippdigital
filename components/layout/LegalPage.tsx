import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { legal, type LegalDoc } from "@/content/legal";
import { site } from "@/content/site";

export default function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <div className="px-5 pb-24 pt-36 md:px-8">
      <article className="mx-auto max-w-3xl">
        <Link href="/" className="inline-flex h-11 items-center gap-2 text-sm text-mute transition-colors hover:text-accent">
          <ArrowLeft size={16} /> Back to home
        </Link>
        <h1 className="mt-6 font-display text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-none tracking-[-0.03em]">{doc.title}</h1>
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-mute">Last updated {legal.lastUpdated}</p>

        {!legal.reviewed && (
          <p className="mt-8 rounded-2xl border border-accent/40 p-4 text-sm text-bone/80">
            Draft template. Fill in the bracketed details and have a qualified professional review this page before publishing.
          </p>
        )}

        <p className="mt-10 text-lg leading-relaxed text-bone/70">{doc.intro}</p>
        {doc.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="mt-12 font-display text-2xl font-medium tracking-tight">{s.heading}</h2>
            {s.body.map((p) => <p key={p} className="mt-4 leading-relaxed text-bone/70">{p}</p>)}
          </section>
        ))}
        <section>
          <h2 className="mt-12 font-display text-2xl font-medium tracking-tight">Contact</h2>
          <p className="mt-4 leading-relaxed text-bone/70">
            Questions about this page? Email <a className="text-accent underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </section>
      </article>
    </div>
  );
}
