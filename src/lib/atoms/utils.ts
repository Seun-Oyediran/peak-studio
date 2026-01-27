import { atom } from "jotai";

export const showMobileMenuAtom = atom(false);
export const showMobileFilterSheetAtom = atom(false);
export const selectedTagAtom = atom("all");
export const selectedProjectIdAtom = atom<string | number | null>(null);
export const isMobileScreenAtom = atom(false);
