"use client";

import Icon from "./Icon";

/** Runs before the page is painted, so a saved theme never flashes. */
export const themeScript = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function ThemeButton() {
  const swap = () => {
    const root = document.documentElement;
    const dark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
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
