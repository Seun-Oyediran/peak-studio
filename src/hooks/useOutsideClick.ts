import { useEffect, useRef, type RefObject } from "react";

function useOutsideClick<T extends HTMLElement>(
  callback: () => void
): RefObject<T> {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        callback();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [callback]);

  return ref as RefObject<T>;
}

export default useOutsideClick;
