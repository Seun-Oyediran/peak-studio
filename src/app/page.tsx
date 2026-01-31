"use client";
import React from "react";
import { motion } from "motion/react";
import { useAtomValue } from "jotai";
import { loadedAtom } from "@/store/lenis";
// import Lenis from "lenis";
import { SlideInSpan } from "@/components/shared/slide-in-span";

export default function Home() {
  const isLoaded = useAtomValue(loadedAtom);
  // const lenis = useAtomValue(lenisAtom);

  // const [currentIndex, setCurrentIndex] = useState(0);

  // useEffect(() => {
  //   if (!lenis) return;

  //   const handleScroll = (data: Lenis) => {
  //     const singleSection = 1 / (10 - 1);
  //     const rawProgress = data.progress / singleSection;
  //     const progress = Math.round((rawProgress + Number.EPSILON) * 1e12) / 1e12;

  //     const currentIndex = Math.max(Math.ceil(progress - 1), 0);
  //     const nextIndex = currentIndex + 1;

  //     console.log(currentIndex, nextIndex, progress);
  //     setCurrentIndex(nextIndex);
  //   };

  //   lenis.on("scroll", handleScroll);

  //   return () => {
  //     lenis.off("scroll", handleScroll);
  //   };
  // }, [lenis]);

  return (
    <div className="flex-1 flex flex-col justify-center px-[4.5rem]">
      {isLoaded && (
        <div className="flex flex-col gap-[3rem]">
          <h1 className="app_brand_name text-[18.75rem] font-medium leading-[17.375rem] tracking-[-0.06em] text-center">
            <motion.span
              className="inline-block"
              initial={{
                y: "calc(50vh + 100%)",
              }}
              animate={{
                y: [
                  "calc(50vh + 100%)",
                  "calc(50vh + 50%)",
                  "calc(50vh + 50%)",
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
                  "calc(50vh + 50%)",
                  "calc(50vh + 50%)",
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
              STUDIOS
            </motion.span>
          </h1>
          <div
            className="flex justify-start"
            style={
              {
                // justifyContent:
                //   currentIndex % 2 === 0 ? "flex-start" : "flex-end",
              }
            }
          >
            <motion.div
              className="max-w-[26.75rem] w-full h-[230px] flex flex-col gap-4"
              layout
            >
              <div className="flex flex-col gap-2">
                <p className="text-xs tracking-[-0.0056em] leading-[0.875rem] text-[#8DD462] font-semibold overflow-hidden">
                  <SlideInSpan delay={3.2}>
                    /01 BUILDING THE COLLECTION
                  </SlideInSpan>
                </p>

                <p className="text-xl tracking-[-0.0056em] leading-[1.5rem] text-black font-semibold overflow-hidden">
                  <SlideInSpan delay={3.3}>
                    MEN’S FALL-WINTER <br /> COLLECTION 2026
                  </SlideInSpan>
                </p>
              </div>

              <div className="flex-col gap-0 flex gap-2">
                <p className="text-xs tracking-[-0.0056em] leading-[1rem] text-[#151515] overflow-hidden">
                  <SlideInSpan delay={3.4}>
                    Subtly rooted in Milan, the visual identity took cues from
                    the city itself. A sharp, angular serif typeface gave the
                    lounge a contemporary Parisian edge while pairing nicely
                    with the bold sempre logo. The contrast between the two
                    created an elevated look that complemented the dreamy sky
                    aesthetic of the space.
                  </SlideInSpan>
                </p>

                <p className="text-xs tracking-[-0.0056em] leading-[1rem] text-[#151515] overflow-hidden">
                  <SlideInSpan delay={3.5}>
                    To build on the sempre Point of View concept, we introduced
                    a graphic element inspired by binoculars. This motif added
                    curiosity, offering athletes a playful hint of what awaited
                    them inside the lounge.
                  </SlideInSpan>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </div>
  );
}
