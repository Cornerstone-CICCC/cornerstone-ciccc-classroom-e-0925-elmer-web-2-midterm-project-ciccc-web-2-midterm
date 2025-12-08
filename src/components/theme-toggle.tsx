import { useEffect, useState } from "react";
import { SunMoon } from "lucide-react";

export const ThemeToggle = () => {
  const [theme, setTheme] = useState<"light" | "dark">(() => getSystemTheme());

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(theme);
    localStorage.setItem("color-theme", theme);
  }, [theme]);

  return (
    <button
      onClick={() => setTheme((theme) => (theme === "dark" ? "light" : "dark"))}
      className="rounded border-2 p-1 transition-colors hover:bg-gray-200 dark:hover:bg-gray-700"
      aria-label="Toggle Dark Mode"
    >
      <SunMoon />
    </button>
  );
};

function getSystemTheme() {
  if (typeof window !== "undefined" && window.localStorage) {
    const storedPrefs = window.localStorage.getItem("color-theme");
    if (typeof storedPrefs === "string") {
      return storedPrefs as "light" | "dark";
    }

    const userMedia = window.matchMedia("(prefers-color-scheme: dark)");
    if (userMedia.matches) {
      return "dark";
    }
  }
  return "light";
}
