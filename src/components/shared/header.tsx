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
        <div className="fixed top-6 left-0 right-0 flex justify-between items-start z-9 px-6">
          <div className="flex flex-col flex-1">
            <p className="text-xs tracking-[-0.0056em] leading-[0.875rem] text-[#0B0B0B] overflow-hidden">
              <SlideInSpan>Radling Collection - Vancouver, Canada</SlideInSpan>
            </p>
          </div>
          <div className="flex-1 flex justify-center gap-1">
            <p className="text-xs tracking-[-0.56%] leading-[0.75rem] font-bold text-black overflow-hidden">
              <SlideInSpan>PEAK STUDIOS</SlideInSpan>
            </p>

            <div className="bg-[#A3A3A3] w-[1px]"></div>
            <p className="text-xs tracking-[-0.56%] leading-[0.75rem] font-bold text-[#A3A3A3] overflow-hidden">
              <SlideInSpan>milan</SlideInSpan>
            </p>
          </div>
          <div className="flex flex-col items-end flex-1">
            <a href="#">
              <p className="text-xs tracking-[-0.0056em] leading-[0.875rem] text-black overflow-hidden">
                <SlideInSpan className="underline">MAIL</SlideInSpan>
              </p>
            </a>

            <a href="#">
              <p className="text-xs tracking-[-0.0056em] leading-[0.875rem] text-black overflow-hidden">
                <SlideInSpan>ABOUT</SlideInSpan>
              </p>
            </a>
          </div>
        </div>
      )}
    </Fragment>
  );
}
