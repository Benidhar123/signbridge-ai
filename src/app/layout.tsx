import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import Sidebar from "@/components/Sidebar";
import MainWrapper from "@/components/MainWrapper";
import React from "react";

export const metadata: Metadata = {
  title: "SignBridge AI – Breaking Communication Barriers",
  description: "AI-powered accessibility platform for deaf and hard-of-hearing communication using IBM AI technologies",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <div className="flex min-h-screen" style={{ background: "var(--bg-primary)" }}>
            <Sidebar />
            <MainWrapper>{children}</MainWrapper>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
