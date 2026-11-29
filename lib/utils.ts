import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const NAVBAR_HEIGHT = 64;

/** Smooth-scrolls to a section by id, leaving room for the sticky navbar. */
export function scrollToId(id: string) {
  if (id === "hero") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - NAVBAR_HEIGHT + 24;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
}
