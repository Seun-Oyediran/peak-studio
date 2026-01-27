"use client";
import { useProgress } from "@react-three/drei";
import React, { Fragment, useEffect } from "react";
import { useAtom } from "jotai";
import { loadedAtom } from "@/store/lenis";
import { AnimatePresence, motion } from "motion/react";

export function Loader() {
  const { progress } = useProgress();
  const [loaded, setLoaded] = useAtom(loadedAtom);

  useEffect(() => {
    if (progress === 100) {
      setTimeout(() => {
        setLoaded(true);
      }, 1000);
    }
  }, [progress, setLoaded]);

  return (
    <Fragment>
      <AnimatePresence>
        {loaded === false && (
          <motion.div
            exit={{
              opacity: 0,
              transition: {
                duration: 1,
              },
            }}
            className="fixed top-0 left-0 right-0 bottom-0 flex flex-col justify-center items-center"
          >
            <h2 className="app_brand_name text-[2rem] leading-[3.75rem] tracking-[-0.56%] text-center">
              {progress.toFixed(0)}%
            </h2>

            <h1 className="app_brand_name text-[14rem] leading-[17.375rem] tracking-[-6%] invisible">
              PEAK STUDIO
            </h1>
          </motion.div>
        )}
      </AnimatePresence>
    </Fragment>
  );
}
