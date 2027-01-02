"use client";

import type { ProjectId } from "./ProjectsSection";

import React, { useRef, useEffect, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Line, Stars } from "@react-three/drei";
import * as THREE from "three";

const constellations: Record<ProjectId, [number, number, number][]> = {
  laser: [[-1, 0, -2], [0, 1, -2], [1, 0, -2], [0, -1, -2]],
  wedding: [[-1.5, 0.6, -2], [-0.4, 1.2, -2], [0.7, 0.4, -2], [1.3, 1.25, -2]],
  musicaula: [[-1.6, -0.65, -2], [-0.55, -1.15, -2], [0.25, -0.45, -2], [1.45, -0.95, -2]],
};

function Constellation({ id, active }: { id: ProjectId; active: boolean }) {
  const group = useRef<THREE.Group>(null);
  const opacity = useRef(0);

  useFrame((_, delta) => {
    if (!group.current) return;
    opacity.current = THREE.MathUtils.damp(opacity.current, active ? 1 : 0, 7, delta);
    group.current.visible = opacity.current > 0.005;
    if (!group.current.visible) return;
    group.current.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.material.opacity = opacity.current * (object.material.isLineMaterial ? 0.65 : 1);
      }
    });
  });

  return (
    <group ref={group}>
      <Line points={constellations[id]} color="#ff7544" lineWidth={1.2} transparent depthWrite={false} />
      {constellations[id].map(point => (
        <mesh key={point.join("-")} position={point}>
          <sphereGeometry args={[0.035, 12, 12]} />
          <meshBasicMaterial color="#ffd89b" transparent depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

const ScrollStars = React.memo(function ScrollStars({ activeProject }: { activeProject: ProjectId | null }) {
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
      group.current.position.z = -Math.min(scrollRef.current / 2000, 1);
    }
  });

  return (
    <group ref={group}>
      <Stars radius={110} depth={70} count={900} factor={4} fade />
      {(Object.keys(constellations) as ProjectId[]).map(id => (
        <Constellation key={id} id={id} active={id === activeProject} />
      ))}
    </group>
  );
});

export default ScrollStars;
