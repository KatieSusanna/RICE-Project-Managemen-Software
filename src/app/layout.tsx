'use client';
import { ThemeProvider } from "next-themes";

import "./globals.css";
import LayoutContent from "./LayoutContent";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex flex-col h-screen bg-[#F8FAFC] dark:bg-[#121212] text-black dark:text-white transition-colors duration-200">
        <ThemeProvider attribute="class" enableSystem defaultTheme="system">
          <LayoutContent>
            {children}
          </LayoutContent>
        </ThemeProvider>
      </body>
    </html>
  );
}