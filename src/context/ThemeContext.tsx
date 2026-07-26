"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

type Theme = "dark" | "light";

interface AppContextType {
  theme: Theme;
  toggleTheme: () => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (v: boolean) => void;
  mobileSidebarOpen: boolean;
  setMobileSidebarOpen: (v: boolean) => void;
}

const AppContext = createContext<AppContextType>({
  theme: "dark",
  toggleTheme: () => {},
  sidebarCollapsed: false,
  setSidebarCollapsed: () => {},
  mobileSidebarOpen: false,
  setMobileSidebarOpen: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("signbridge-theme") as Theme | null;
    if (saved) setTheme(saved);
    const savedCollapsed = localStorage.getItem("signbridge-sidebar") === "true";
    setSidebarCollapsed(savedCollapsed);
  }, []);

  useEffect(() => {
    document.documentElement.className = theme === "light" ? "light" : "";
    localStorage.setItem("signbridge-theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("signbridge-sidebar", String(sidebarCollapsed));
  }, [sidebarCollapsed]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return (
    <AppContext.Provider value={{
      theme, toggleTheme,
      sidebarCollapsed, setSidebarCollapsed,
      mobileSidebarOpen, setMobileSidebarOpen,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useTheme = () => useContext(AppContext);
