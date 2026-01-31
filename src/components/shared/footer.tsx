"use client";
import React, { Fragment, useState } from "react";
import { useAtomValue } from "jotai";
import { loadedAtom } from "@/store/lenis";
import { SlideInSpan } from "./slide-in-span";

export function Footer() {
  const isLoaded = useAtomValue(loadedAtom);
  const [showCookieBanner, setShowCookieBanner] = useState(true);

  return (
    <Fragment>
      {isLoaded && (
        <div className="fixed bottom-6 left-0 right-0 flex justify-between items-end z-99 pointer-events-none px-6">
          {showCookieBanner && (
            <div className="flex items-center gap-[2.125rem] py-8 px-6 bg-[#0B0B0B]">
              <p className="max-w-[8.625rem] w-full text-[#F6F6F6] text-[10px] leading-[0.75rem] tracking-[-0.0056em]">
                This website uses cookies,
                <span className="underline"> Learn More</span>
              </p>

              <button
                type="button"
                className="text-[#F6F6F6] text-[10px] leading-[0.75rem] tracking-[-0.0056em] border boerder-[#BABABA] px-4 py-[0.625rem] rounded-[1.875rem] pointer-events-auto"
                onClick={() => {
                  setShowCookieBanner(false);
                }}
              >
                ACCEPT
              </button>
            </div>
          )}

          {!showCookieBanner && <div className=""></div>}

          <div className="flex items-center gap-4">
            <a href="#">
              <p className="text-xs tracking-[-0.0056em] leading-[0.875rem] text-black overflow-hidden">
                <SlideInSpan>INSTAGRAM</SlideInSpan>
              </p>
            </a>

            <a href="#">
              <p className="text-xs tracking-[-0.0056em] leading-[0.875rem] text-black overflow-hidden">
                <SlideInSpan>THREADS</SlideInSpan>
              </p>
            </a>
          </div>
        </div>
      )}
    </Fragment>
  );
}
