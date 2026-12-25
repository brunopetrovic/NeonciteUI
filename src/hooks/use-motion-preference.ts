import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";
const matches = () => window.matchMedia(query).matches;
function subscribe(onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}
// Use the same neutral first render on the server and during hydration.
// CSS independently suppresses movement before scripts have loaded.
export function useMotionPreference() {
  return useSyncExternalStore<boolean | null>(subscribe, matches, () => null);
}
