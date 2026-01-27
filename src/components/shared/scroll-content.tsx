"use client";
import React, { useEffect, useRef } from "react";
import Lenis from "lenis";
import Snap from "lenis/snap";
import { lenisAtom } from "@/store/lenis";
import { useAtom } from "jotai";

type SnapType = "proximity" | "mandatory" | "lock";
const snapType: SnapType = "mandatory";

export function ScrollContent() {
  const [lenis, setLenis] = useAtom(lenisAtom);

  const containerRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    // Initialize Lenis
    const lenisInstance = new Lenis({
      wrapper: containerRef.current,
      content: containerRef.current,
    });
    setLenis(lenisInstance);

    // Animation frame loop
    function raf(time: number) {
      lenisInstance.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenisInstance.destroy();
      setLenis(null);
    };
  }, [setLenis]);

  useEffect(() => {
    if (!lenis) return;

    // Create new snap instance with current settings
    const snap = new Snap(lenis, {
      type: snapType,
      debounce: snapType === "lock" ? 0 : 100,
      duration: 1,

      // onSnapStart: ({ index }) => {
      //   setCurrentSection(index ?? 0);
      // },
    });
    // snapRef.current = snap;

    // Add snap points for each section
    sectionsRef.current.forEach((section) => {
      if (section) {
        snap.addElement(section, { align: ["start"] });
      }
    });

    return () => {
      snap.stop();
    };
  }, [lenis]);

  return (
    <div
      ref={containerRef}
      className="fixed top-0 left-0 right-0 bottom-0 overflow-y-auto z-50"
    >
      {Array(10)
        .fill(0)
        .map((_, index) => {
          return (
            <div
              ref={(el) => {
                sectionsRef.current[index] = el;
              }}
              key={index}
              style={{
                background: index % 2 === 0 ? "red" : "blue",
              }}
              className="h-[100vh] opacity-50 pointer-events-none invisible"
            ></div>
          );
        })}
    </div>
  );
}
