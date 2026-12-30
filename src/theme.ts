import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";
const root = document.documentElement;
const listeners = new Set<() => void>();
// vite.config.ts puts a small script in every page that sets this before anything is drawn.
const read = () => root.dataset.theme as Theme;

export function setTheme(theme: Theme) {
  root.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Storage is blocked: the choice lasts until the page closes.
  }
  listeners.forEach((l) => l());
}

export const useTheme = () =>
  useSyncExternalStore((l) => {
    listeners.add(l);
    return () => listeners.delete(l);
  }, read);
