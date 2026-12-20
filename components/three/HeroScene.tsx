"use client";
import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import GrowthNode from "./GrowthNode";
import Particles from "./Particles";

export default function HeroScene({ mode }: { mode: "full" | "lite" }) {
  const wrap = useRef<HTMLDivElement>(null);
  const scroll = useRef(0);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const lite = mode === "lite";

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting)); // pause when off-screen
    if (wrap.current) io.observe(wrap.current);
    const onScroll = () => { scroll.current = Math.min(1, Math.max(0, window.scrollY / window.innerHeight)); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <div
      ref={wrap} aria-hidden
      className={`absolute inset-x-0 top-0 h-[58svh] transition-opacity duration-1000 md:inset-0 md:h-full ${ready ? "opacity-100" : "opacity-0"}`}
    >
      <Canvas
        dpr={[1, lite ? 1.25 : 1.75]}
        frameloop={visible ? "always" : "never"}
        camera={{ position: [0, 0, 7], fov: 38 }}
        gl={{ antialias: !lite, powerPreference: "high-performance" }}
        onCreated={() => setReady(true)}
      >
<Environment resolution={256} frames={1}>
  <Lightformer form="rect" intensity={3} position={[-4, 3, 3]} scale={[8, 4, 1]} color="#ffffff" />
  <Lightformer form="rect" intensity={2} position={[5, -2, 2]} scale={[4, 6, 1]} color="#c8ff3d" />
  <Lightformer form="rect" intensity={1.5} position={[0, 0, 6]} scale={[10, 6, 1]} color="#8a8a90" />
  <Lightformer form="ring" intensity={1.5} position={[0, 4, -4]} scale={4} color="#f1eee7" />
  <Lightformer form="rect" intensity={1.2} position={[-6, -3, -2]} scale={[5, 5, 1]} color="#ffffff" />
</Environment>
        <GrowthNode lite={lite} scroll={scroll} />
        <Particles count={lite ? 500 : 1500} />
      </Canvas>
    </div>
  );
}
