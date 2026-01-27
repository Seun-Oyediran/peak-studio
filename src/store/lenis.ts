import { atom } from "jotai";
import type Lenis from "lenis";

export const lenisAtom = atom<Lenis | null>(null);
export const loadedAtom = atom<boolean>(false);
