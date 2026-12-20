export default function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <p className="font-mono text-xs uppercase tracking-[0.2em] text-mute">
      <span className="text-accent">{index}</span> / {label}
    </p>
  );
}
