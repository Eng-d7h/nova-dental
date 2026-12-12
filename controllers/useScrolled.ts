"use client";

import { useSyncExternalStore } from "react";

const subscribe = (cb: () => void) => {
  window.addEventListener("scroll", cb, { passive: true });
  return () => window.removeEventListener("scroll", cb);
};

/** True once the page has scrolled past `offset` pixels. */
export function useScrolled(offset = 40) {
  return useSyncExternalStore(subscribe, () => window.scrollY > offset, () => false);
}
