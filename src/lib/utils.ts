import { Transition } from "motion/react";

export const getSlideInTransition = (
  delay = 1.5,
  duration = 0.5,
): Transition<any> => {
  return {
    duration: duration,
    ease: [0.33, 1, 0.68, 1],
    delay: delay,
  };
};
