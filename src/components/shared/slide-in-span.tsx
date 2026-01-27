"use client";
import React, { ReactNode } from "react";
import { motion } from "motion/react";
import { getSlideInTransition } from "@/lib/utils";

interface IProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
}

export function SlideInSpan(props: IProps) {
  const { children, delay, duration } = props;

  return (
    <motion.span
      initial={{ y: "100%" }}
      animate={{ y: "0%" }}
      transition={getSlideInTransition(delay, duration)}
      className="inline-block"
    >
      {children}
    </motion.span>
  );
}
