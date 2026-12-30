"use client";

import Icon from "./Icon";

/** Runs before the page is painted, so the theme never flashes. Dark is the theme until somebody chooses. */
export const themeScript = `var t="dark";try{t=localStorage.getItem("theme")||t}catch(e){}document.documentElement.dataset.theme=t`;

export const isDark = () => document.documentElement.dataset.theme !== "light";

export default function ThemeButton() {
  const swap = () => {
    const root = document.documentElement;
    root.dataset.theme = isDark() ? "light" : "dark";
    try {
      localStorage.setItem("theme", root.dataset.theme);
    } catch {
      // Private browsing can refuse storage. The choice then lasts for this visit.
    }
  };
  return (
    <button type="button" className="round" onClick={swap} aria-label="Switch between light and dark">
      <Icon name="moon" />
      <Icon name="sun" />
    </button>
  );
}
