"use client";

import React, { useRef, useEffect, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Line, Stars } from "@react-three/drei";
import * as THREE from "three";

const constellations = [
  [[-1.5, 0.6, -2], [-0.4, 1.2, -2], [0.7, 0.4, -2], [1.3, 1.25, -2]],
  [[-1.6, -0.65, -2], [-0.55, -1.15, -2], [0.25, -0.45, -2], [1.45, -0.95, -2]],
] as [number, number, number][][];

const ScrollStars = React.memo(function ScrollStars({ activeProject }: { activeProject: number | null }) {
  const group = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const scrollRef = useRef(0);
  const { invalidate } = useThree();

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      invalidate();
    };
    const handleMouseMove = (event: MouseEvent) => {
      mouse.current.x =
        Math.round((event.clientX / window.innerWidth) * 100) / 50 - 1;
      mouse.current.y =
        -Math.round((event.clientY / window.innerHeight) * 100) / 50 + 1;
    };
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [invalidate]);

  useFrame(() => {
    if (group.current) {
      scrollRef.current += (scrollY - scrollRef.current) * 0.05;
      group.current.rotation.y +=
        (mouse.current.x * 0.2 - group.current.rotation.y) * 0.05;
      group.current.rotation.x +=
        (mouse.current.y * 0.2 - group.current.rotation.x) * 0.05;
      group.current.position.z = -scrollRef.current * 0.7;
    }
  });

  return (
    <group ref={group}>
      <Stars radius={110} depth={70} count={900} factor={4} fade />
      {activeProject !== null && (
        <group>
          <Line points={constellations[activeProject]} color="#67e8f9" lineWidth={1.2} transparent opacity={0.7} />
          {constellations[activeProject].map((point) => <mesh key={point.join("-")} position={point}><sphereGeometry args={[0.035, 12, 12]} /><meshBasicMaterial color="#a5f3fc" /></mesh>)}
        </group>
      )}
    </group>
  );
});

export default ScrollStars;
