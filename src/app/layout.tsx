'use client';
import { ThemeProvider } from "next-themes";
import "./globals.css";
import LayoutContent from "./LayoutContent";
import { SessionProvider } from "next-auth/react";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex flex-col h-screen bg-[#F8FAFC] dark:bg-[#121212] text-black dark:text-white transition-colors duration-200">
        <SessionProvider>
        <ThemeProvider attribute="class" enableSystem defaultTheme="system">
          <LayoutContent>
            {children}
          </LayoutContent>
        </ThemeProvider>
        </SessionProvider>
      </body>
    </html>
  );
}