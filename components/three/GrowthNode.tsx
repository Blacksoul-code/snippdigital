"use client";
import { useRef, type MutableRefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

type Props = { lite: boolean; scroll: MutableRefObject<number> };

const dark = <meshStandardMaterial color="#1b1b1e" metalness={0.9} roughness={0.25} flatShading />;

export default function GrowthNode({ lite, scroll }: Props) {
  const motionGroup = useRef<THREE.Group>(null!);
  const core = useRef<THREE.Mesh>(null!);
  const ring = useRef<THREE.Mesh>(null!);
  const width = useThree((s) => s.size.width);
  const wide = width >= 1024;

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const s = scroll.current; // 0 to 1 across the hero
    const { x, y } = state.pointer;
    const g = motionGroup.current;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, x * 0.5 + s * 1.6, 3, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -y * 0.3 + s * 0.6, 3, dt);
    g.position.y = THREE.MathUtils.damp(g.position.y, s * 1.2, 3, dt);
    core.current.rotation.y = t * 0.15;
    core.current.rotation.z = t * 0.07;
    ring.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.4) * 0.1;
    ring.current.rotation.z = t * 0.2;
  });

  return (
    <group position={[wide ? 1.9 : 0, 0, 0]} scale={wide ? 0.85 : 0.8}>
      <group ref={motionGroup}>
        <mesh ref={core}>
          <icosahedronGeometry args={[1.35, 1]} />
          <meshPhysicalMaterial color="#d9d6cf" metalness={1} roughness={0.28} clearcoat={1} flatShading />
        </mesh>
        <mesh scale={1.04}>
          <icosahedronGeometry args={[1.35, 1]} />
          <meshBasicMaterial color="#c8ff3d" wireframe transparent opacity={0.28} />
        </mesh>
        <mesh ref={ring}>
          <torusGeometry args={[2.1, 0.012, 16, 180]} />
          <meshBasicMaterial color="#c8ff3d" />
        </mesh>

        {!lite && (
          <>
            <Float speed={1.2} rotationIntensity={0.8} floatIntensity={1.2} position={[-2.9, 1.3, -0.6]}>
              <mesh><octahedronGeometry args={[0.38]} />{dark}</mesh>
            </Float>
            <Float speed={1.5} rotationIntensity={1} floatIntensity={1} position={[2.7, -1.3, 0.3]}>
              <mesh><tetrahedronGeometry args={[0.34]} />{dark}</mesh>
            </Float>
            <Float speed={1} rotationIntensity={0.6} floatIntensity={1.4} position={[1.8, 1.9, -1.2]}>
              <mesh><icosahedronGeometry args={[0.22, 0]} />{dark}</mesh>
            </Float>
          </>
        )}
      </group>
    </group>
  );
}
