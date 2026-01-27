"use client";
import React, { Fragment } from "react";
import { loadedAtom } from "@/store/lenis";
import { useAtomValue } from "jotai";
import { SlideInSpan } from "./slide-in-span";

export function Header() {
  const isLoaded = useAtomValue(loadedAtom);

  return (
    <Fragment>
      {isLoaded && (
        <div className="fixed top-6 left-0 right-0 flex justify-between items-start z-9 px-5">
          <div className="flex flex-col">
            <p className="text-base tracking-[-0.56%] leading-[1.25rem] font-medium text-black overflow-hidden">
              <SlideInSpan>Radling Collection</SlideInSpan>
            </p>
            <p className="text-base tracking-[-0.56%] leading-[1.25rem] font-medium text-black overflow-hidden">
              <SlideInSpan delay={1.6}>Vancouver, Canada</SlideInSpan>
            </p>
          </div>
          <p className="text-lg tracking-[-0.56%] leading-[1.25rem] font-medium text-black overflow-hidden">
            <SlideInSpan>Peak Studios</SlideInSpan>
          </p>
          <div className="flex items-center gap-4">
            <a href="#">
              <p className="text-base tracking-[-0.56%] leading-[1.25rem] font-medium text-black overflow-hidden">
                <SlideInSpan>About</SlideInSpan>
              </p>
            </a>

            <a href="#">
              <p className="text-base tracking-[-0.56%] leading-[1.25rem] font-medium text-black overflow-hidden">
                <SlideInSpan>Mail</SlideInSpan>
              </p>
            </a>
          </div>
        </div>
      )}
    </Fragment>
  );
}
