"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";

interface toggleThemeProps {
  lightIcon: React.ReactNode;
  darkIcon: React.ReactNode;
}

export function ThemeToggle({ lightIcon, darkIcon }: toggleThemeProps) {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Avoid rendering any icon until the client knows the theme
    return (
      <button
        disabled
        className="p-2 rounded-xl bg-gray-100 dark:bg-slate-900 transition-colors"
        aria-label="Toggle theme"
      >
        <div className="h-5 w-5" />
      </button>
    );
  }

  const toggleTheme = () => {
    setTheme(resolvedTheme === "light" ? "dark" : "light");
  };

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-xl border cursor-pointer border-gray-100 dark:border-slate-700 bg-gray-100 dark:bg-slate-800 ahover:bg-gray-300 dark:hover:bg-slate-700 transition-colors"
      aria-label="Toggle theme button"
    >
      {resolvedTheme === "dark" ? darkIcon : lightIcon}
    </button>
  );
}
