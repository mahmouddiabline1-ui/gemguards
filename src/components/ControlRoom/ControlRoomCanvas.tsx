"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture, Stars } from "@react-three/drei";
import * as THREE from "three";

function Particles({ count = 800 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) {
      arr[i] = (Math.random() - 0.5) * 20;
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.02;
      ref.current.rotation.x += delta * 0.005;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#c9a84c"
        transparent
        opacity={0.5}
        sizeAttenuation
      />
    </points>
  );
}

function CCTVScreens() {
  const texture = useTexture("/images/control_room.png");
  const groupRef = useRef<THREE.Group>(null);
  const clock = useRef(0);

  useFrame((_, delta) => {
    clock.current += delta;
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(clock.current * 0.15) * 0.08;
    }
  });

  const screens = [
    { pos: [0, 0, 0] as [number, number, number], rot: [0, 0, 0] as [number, number, number], scale: 1 },
    { pos: [-3.5, 0, -1.5] as [number, number, number], rot: [0, 0.45, 0] as [number, number, number], scale: 0.7 },
    { pos: [3.5, 0, -1.5] as [number, number, number], rot: [0, -0.45, 0] as [number, number, number], scale: 0.7 },
    { pos: [-6.5, 0.5, -3] as [number, number, number], rot: [0, 0.7, 0] as [number, number, number], scale: 0.5 },
    { pos: [6.5, 0.5, -3] as [number, number, number], rot: [0, -0.7, 0] as [number, number, number], scale: 0.5 },
  ];

  return (
    <group ref={groupRef}>
      {screens.map((s, i) => (
        <mesh key={i} position={s.pos} rotation={s.rot} scale={[s.scale * 4, s.scale * 2.5, 1]}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial map={texture} color={i === 0 ? "#ffffff" : "#888888"} />
        </mesh>
      ))}

      {/* Screen glow frames */}
      {screens.map((s, i) => (
        <mesh key={`frame-${i}`} position={s.pos} rotation={s.rot} scale={[s.scale * 4.1, s.scale * 2.6, 1]}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial color="#c9a84c" transparent opacity={0.04} wireframe />
        </mesh>
      ))}
    </group>
  );
}

function Scene() {
  const { camera } = useThree();
  const t = useRef(0);

  useFrame((_, delta) => {
    t.current += delta;
    camera.position.y = Math.sin(t.current * 0.2) * 0.15;
    camera.position.x = Math.sin(t.current * 0.1) * 0.1;
  });

  return (
    <>
      <color attach="background" args={["#060608"]} />
      <fog attach="fog" args={["#060608", 8, 25]} />
      <ambientLight intensity={0.1} />
      <pointLight position={[0, 3, 2]} intensity={0.5} color="#c9a84c" />
      <pointLight position={[-5, 0, 0]} intensity={0.2} color="#1e3a5f" />
      <Stars radius={60} depth={30} count={1500} factor={2} saturation={0} fade speed={0.5} />
      <Particles />
      <CCTVScreens />
    </>
  );
}

export default function ControlRoomCanvas() {
  return (
    <Canvas camera={{ position: [0, 0, 7], fov: 60 }} dpr={[1, 1.5]}>
      <Scene />
    </Canvas>
  );
}
