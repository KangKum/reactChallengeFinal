import { atom } from "jotai";

export const isBigPictureOpen = atom<null | string>(null);
export const bigPictureUrl = atom<string | null>(null);
export const searchKeyword = atom<string[]>([]);
