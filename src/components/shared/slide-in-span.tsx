"use client";
import React, { ReactNode } from "react";
import { motion } from "motion/react";
import { getSlideInTransition } from "@/lib/utils";

interface IProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}

export function SlideInSpan(props: IProps) {
  const { children, delay, duration, className = "" } = props;

  return (
    <motion.span
      initial={{ y: "100%" }}
      animate={{ y: "0%" }}
      transition={getSlideInTransition(delay, duration)}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.span>
  );
}
