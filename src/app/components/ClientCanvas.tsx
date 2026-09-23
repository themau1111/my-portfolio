"use client";

import React from "react";
import { Canvas } from "@react-three/fiber";
import ScrollStars from "./ScrollStars";

export default function ClientCanvas({ activeProject }: { activeProject: number | null }) {
  return (
    <Canvas dpr={[1, 1.25]} camera={{ position: [0, 0, 1] }}>
      <ScrollStars activeProject={activeProject} />
    </Canvas>
  );
}
