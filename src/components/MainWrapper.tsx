"use client";
import React from "react";
import { useTheme } from "@/context/ThemeContext";

export default function MainWrapper({ children }: { children: React.ReactNode }) {
  const { sidebarCollapsed } = useTheme();

  return (
    <main
      id="main-content"
      className="flex-1 flex flex-col min-h-screen min-w-0 transition-[margin] duration-300"
      style={{
        marginLeft: sidebarCollapsed ? "4rem" : "16rem",
      }}
    >
      {children}
    </main>
  );
}
