import { useId, type ReactNode } from "react";
import Image from "next/image";
import type { Pattern, Project } from "@/content/projects";

const shapes: Record<Pattern, (c: string) => ReactNode> = {
  rings: (c) => <g fill="none" stroke={c} strokeOpacity=".5">{[40, 80, 120, 160].map((r) => <circle key={r} cx="260" cy="150" r={r} />)}</g>,
  grid: (c) => <g fill={c}>{Array.from({ length: 20 }, (_, i) => <rect key={i} x={20 + (i % 5) * 74} y={20 + Math.floor(i / 5) * 68} width="62" height="56" rx="8" fillOpacity={i % 3 === 0 ? 0.55 : 0.12} />)}</g>,
  waves: (c) => <g fill="none" stroke={c} strokeOpacity=".6" strokeWidth="2">{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M0 ${90 + i * 28} C100 ${50 + i * 28} 200 ${150 + i * 28} 400 ${90 + i * 28}`} />)}</g>,
  blocks: (c) => <g fill={c}><rect x="60" y="50" width="170" height="200" rx="18" fillOpacity=".5" /><rect x="170" y="90" width="170" height="170" rx="18" fillOpacity=".25" /></g>,
  orbit: (c) => <g fill="none" stroke={c} strokeOpacity=".7"><circle cx="200" cy="150" r="60" fill={c} fillOpacity=".25" /><ellipse cx="200" cy="150" rx="150" ry="50" transform="rotate(-20 200 150)" /><circle cx="330" cy="100" r="6" fill={c} /></g>,
  lines: (c) => <g stroke={c} strokeOpacity=".4" strokeWidth="2">{Array.from({ length: 14 }, (_, i) => <line key={i} x1={i * 36 - 60} y1="320" x2={i * 36 + 120} y2="-20" />)}</g>,
};

/** Real image if `project.image` is set, otherwise a generated abstract placeholder. Fills its (relative) parent. */
export default function ProjectVisual({ p }: { p: Project }) {
  const uid = useId().replace(/:/g, "");
  if (p.image) {
    return <Image src={p.image} alt={`${p.name} project preview`} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />;
  }
  const [a, b, c] = p.palette;
  return (
    <svg aria-hidden viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
      <defs>
        <linearGradient id={uid} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${uid})`} />
      {shapes[p.pattern](c)}
    </svg>
  );
}
