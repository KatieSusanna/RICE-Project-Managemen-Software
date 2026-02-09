'use client';

import { useEffect, useState } from "react";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    } else {
      setIsDark(false);
      document.documentElement.classList.remove("dark");
    }
  }, []);

 
  const toggleTheme = () => {
    const html = document.documentElement;
    const newIsDark = !isDark;
    if (newIsDark) {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
    setIsDark(newIsDark);
    localStorage.setItem("theme", newIsDark ? "dark" : "light");
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex flex-col h-screen bg-white dark:bg-[#191B2B] text-black dark:text-white transition-colors duration-200">

        <header className="bg-sky-200 dark:bg-[#23263A] text-black dark:text-white p-4 h-[64px] shadow-lg flex items-center justify-between">
          <h1 className="text-xl font-semibold">Project Dashboard</h1>

          <button
            onClick={toggleTheme}
            className="px-4 py-2 rounded-lg bg-gray-300 dark:bg-gray-600 text-black dark:text-white hover:bg-gray-400 dark:hover:bg-gray-500 transition-colors duration-200 font-medium"
          >
            {isDark ? '☀️' : '🌙'}
          </button>
        </header>

        <main className="flex-1 flex flex-col">
          {children}
        </main>

        <footer className="text-center text-gray-500 dark:text-gray-400 text-sm py-6 border-t border-gray-300 dark:border-gray-700">
          © 2025 Katie Griffiths. Made with ❤️
        </footer>

      </body>
    </html>
  );
}
