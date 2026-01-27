"use client";
import React, { Fragment } from "react";
import { useAtomValue } from "jotai";
import { loadedAtom } from "@/store/lenis";
import { SlideInSpan } from "./slide-in-span";

export function Footer() {
  const isLoaded = useAtomValue(loadedAtom);

  return (
    <Fragment>
      {isLoaded && (
        <div className="fixed bottom-6 left-0 right-0 flex justify-between items-start z-9 px-5">
          <div className="flex flex-col">
            <p className="text-base tracking-[-0.56%] leading-[1.25rem] font-medium text-black overflow-hidden">
              <SlideInSpan>Peak Studios is a conceptual fashion</SlideInSpan>
            </p>
            <p className="text-base tracking-[-0.56%] leading-[1.25rem] font-medium text-black overflow-hidden">
              <SlideInSpan delay={1.6}>
                house specializing in avant-garde design.
              </SlideInSpan>
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a href="#">
              <p className="text-base tracking-[-0.56%] leading-[1.25rem] font-medium text-black overflow-hidden">
                <SlideInSpan>Instagram</SlideInSpan>
              </p>
            </a>

            <a href="#">
              <p className="text-base tracking-[-0.56%] leading-[1.25rem] font-medium text-black overflow-hidden">
                <SlideInSpan>Threads</SlideInSpan>
              </p>
            </a>
          </div>
        </div>
      )}
    </Fragment>
  );
}
