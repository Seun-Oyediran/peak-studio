"use client";
import React from "react";
import { motion } from "motion/react";
import { useAtomValue } from "jotai";
import { loadedAtom } from "@/store/lenis";
import { getSlideInTransition } from "@/lib/utils";

export default function Home() {
  const isLoaded = useAtomValue(loadedAtom);

  return (
    <div className="flex-1 flex flex-col items-center justify-center">
      {isLoaded && (
        <div className="flex flex-col">
          <div className="flex flex-col">
            <p className="text-center text-base tracking-[-0.56%] leading-[1.25rem] text-black overflow-hidden">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                transition={getSlideInTransition()}
                className="inline-block"
              >
                A collection exploring the silent dialogue between identity
              </motion.span>
            </p>
            <p className="text-center text-base tracking-[-0.56%] leading-[1.25rem] text-black overflow-hidden">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                transition={getSlideInTransition(1.6)}
                className="inline-block"
              >
                and duality. Through silhouettes and textures.
              </motion.span>
            </p>
          </div>
          <h1 className="app_brand_name text-[14rem] leading-[17.375rem] tracking-[-6%]">
            <motion.span
              className="inline-block"
              initial={{
                y: "calc(50vh + 100%)",
              }}
              animate={{
                y: [
                  "calc(50vh + 100%)",
                  "calc(50vh + -10%)",
                  "calc(50vh + -10%)",
                  "0%",
                ],
              }}
              transition={{
                duration: 2,
                times: [0, 0.25, 0.5, 1],
                ease: [[0.33, 1, 0.68, 1], "linear", [0.33, 1, 0.68, 1]],
              }}
            >
              PEAK
            </motion.span>

            <motion.span
              className="inline-block ml-8"
              initial={{
                y: "calc(50vh + 100%)",
              }}
              animate={{
                y: [
                  "calc(50vh + 100%)",
                  "calc(50vh + 100%)",
                  "calc(50vh + -10%)",
                  "calc(50vh + -10%)",
                  "0%",
                ],
              }}
              transition={{
                duration: 2,
                times: [0, 0.15, 0.35, 0.5, 1],
                ease: [
                  "linear",
                  [0.33, 1, 0.68, 1],
                  "linear",
                  [0.33, 1, 0.68, 1],
                ],
              }}
            >
              STUDIO
            </motion.span>
          </h1>
          <div className="flex flex-col invisible">
            <p className="text-center text-base tracking-[-0.56%] leading-[1.25rem] text-black">
              A collection exploring the silent dialogue between identity
            </p>
            <p className="text-center text-base tracking-[-0.56%] leading-[1.25rem] text-black">
              and duality. Through silhouettes and textures.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
