"use client";
import { useEffect, useState } from "react";

export type SceneMode = "full" | "lite" | "none";

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Decides how much 3D this device gets. null = not decided yet (first paint). */
export function useSceneMode(): SceneMode | null {
  const [mode, setMode] = useState<SceneMode | null>(null);
  useEffect(() => {
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !hasWebGL() || nav.connection?.saveData || (nav.deviceMemory ?? 8) <= 2) {
      setMode("none");
      return;
    }
    const small = window.innerWidth < 768 || (navigator.hardwareConcurrency ?? 8) <= 4;
    setMode(small ? "lite" : "full");
  }, []);
  return mode;
}
