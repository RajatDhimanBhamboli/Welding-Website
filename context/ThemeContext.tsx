"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type ThemeType = "cobalt" | "cyan" | "emerald" | "indigo";
export type ColorMode = "light" | "dark";

interface ThemeContextType {
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
  colorMode: ColorMode;
  setColorMode: (mode: ColorMode) => void;
  toggleColorMode: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function applyThemeClass(newTheme: ThemeType) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.classList.remove("theme-cobalt", "theme-cyan", "theme-emerald", "theme-indigo");
  root.classList.add(`theme-${newTheme}`);
}

function applyColorModeClass(mode: ColorMode) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.classList.toggle("dark", mode === "dark");
  root.classList.toggle("light", mode === "light");
}

function resolveInitialColorMode(): ColorMode {
  if (typeof window === "undefined") return "light";
  try {
    const saved = localStorage.getItem("vw_color_mode");
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  } catch {
    return "light";
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeType>(() => {
    if (typeof window === "undefined") return "cobalt";
    try {
      const savedTheme = localStorage.getItem("vw_theme") as ThemeType;
      return savedTheme && ["cobalt", "cyan", "emerald", "indigo"].includes(savedTheme)
        ? savedTheme
        : "cobalt";
    } catch {
      return "cobalt";
    }
  });

  const [colorMode, setColorModeState] = useState<ColorMode>(resolveInitialColorMode);

  useEffect(() => {
    applyThemeClass(theme);
  }, [theme]);

  useEffect(() => {
    applyColorModeClass(colorMode);
  }, [colorMode]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e: MediaQueryListEvent) => {
      try {
        const manual = localStorage.getItem("vw_color_mode");
        if (manual !== "dark" && manual !== "light") {
          setColorModeState(e.matches ? "dark" : "light");
        }
      } catch {
        setColorModeState(e.matches ? "dark" : "light");
      }
    };
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  const setTheme = (newTheme: ThemeType) => {
    setThemeState(newTheme);
    try {
      localStorage.setItem("vw_theme", newTheme);
    } catch {
      // Ignore storage errors
    }
    applyThemeClass(newTheme);
  };

  const setColorMode = (mode: ColorMode) => {
    setColorModeState(mode);
    try {
      localStorage.setItem("vw_color_mode", mode);
    } catch {
      // Ignore storage errors
    }
    applyColorModeClass(mode);
  };

  const toggleColorMode = () => {
    setColorMode(colorMode === "dark" ? "light" : "dark");
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, colorMode, setColorMode, toggleColorMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
