import { stats } from "@/content/stats";
import CountUp from "@/components/ui/CountUp";
import SectionLabel from "@/components/ui/SectionLabel";

export default function Stats() {
  return (
    <section id="stats" className="border-t border-white/5 px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SectionLabel index="06" label="Results" />
          {!stats.verified && (
            <span className="rounded-full border border-accent/40 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-accent">
              Placeholder figures
            </span>
          )}
        </div>
        <dl className="mt-12 grid grid-cols-2 gap-y-14 lg:grid-cols-4">
          {stats.items.map((s) => (
            <div key={s.label} className="flex flex-col-reverse border-l border-white/10 pl-5 md:pl-6">
              <dt className="mt-3 max-w-[14rem] text-sm text-mute">{s.label}</dt>
              <dd className="font-display text-5xl font-semibold tracking-tighter text-bone md:text-7xl xl:text-8xl">
                <CountUp value={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
