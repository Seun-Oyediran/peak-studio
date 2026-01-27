"use client";
import React from "react";
import { Canvas } from "@react-three/fiber";
import { Experience } from "./experience";

export function Scene() {
  return (
    <div className="top-0 left-0 right-0 bottom-0 fixed z-[9]">
      <Canvas
        style={{
          width: "100%",
          height: "100%",
        }}
      >
        <Experience />
      </Canvas>
    </div>
  );
}
