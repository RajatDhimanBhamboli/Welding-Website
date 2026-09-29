"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type ThemeType = "orange" | "cyan" | "rust" | "green";

interface ThemeContextType {
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeType>("orange");

  useEffect(() => {
    const savedTheme = localStorage.getItem("vw_theme") as ThemeType;
    if (savedTheme && ["orange", "cyan", "rust", "green"].includes(savedTheme)) {
      setThemeState(savedTheme);
      applyThemeClass(savedTheme);
    } else {
      applyThemeClass("orange");
    }
  }, []);

  const applyThemeClass = (newTheme: ThemeType) => {
    const root = document.documentElement;
    root.classList.remove("theme-orange", "theme-cyan", "theme-rust", "theme-green");
    root.classList.add(`theme-${newTheme}`);
  };

  const setTheme = (newTheme: ThemeType) => {
    setThemeState(newTheme);
    localStorage.setItem("vw_theme", newTheme);
    applyThemeClass(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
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
