/** Static poster: shown before 3D loads and permanently for reduced-motion / low-power devices. */
export default function SceneFallback() {
  return (
    <div aria-hidden className="absolute inset-x-0 top-0 h-[58svh] md:inset-0 md:h-full">
      <div className="absolute inset-0 bg-[radial-gradient(55%_50%_at_50%_45%,rgba(200,255,61,0.09),transparent_70%)] md:bg-[radial-gradient(40%_55%_at_72%_48%,rgba(200,255,61,0.09),transparent_70%)]" />
      <div className="absolute left-1/2 top-[45%] size-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 md:left-[72%] md:size-96" />
      <div className="absolute left-1/2 top-[45%] size-36 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-2xl border border-accent/30 md:left-[72%] md:size-60" />
    </div>
  );
}
