import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import Sidebar from "@/components/Sidebar";
import MainWrapper from "@/components/MainWrapper";
import React from "react";
import { headers } from "next/headers";

export const metadata: Metadata = {
  title: "SignBridge AI – Breaking Communication Barriers",
  description: "AI-powered accessibility platform for deaf and hard-of-hearing communication using IBM AI technologies",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const headersList = await headers();
  const pathname = headersList.get("x-pathname") ?? headersList.get("x-invoke-path") ?? "";
  const isLogin = pathname.startsWith("/login");

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          {isLogin ? (
            // Login page: full-screen, no sidebar or topbar
            <>{children}</>
          ) : (
            <div className="flex min-h-screen" style={{ background: "var(--bg-primary)" }}>
              <Sidebar />
              <MainWrapper>{children}</MainWrapper>
            </div>
          )}
        </ThemeProvider>
      </body>
    </html>
  );
}
