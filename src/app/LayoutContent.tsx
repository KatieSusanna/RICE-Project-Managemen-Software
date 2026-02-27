'use client';
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import LogoutButton from "./components/LogoutButton";

export default function LayoutContent({ children }: { children: React.ReactNode }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  function toggleTheme() {
    setTheme(theme === "dark" ? "light" : "dark");
  }

  return (
    <div className="flex flex-col h-screen">
      <header className="bg-sky-200 dark:bg-[#23263A] text-black dark:text-white p-4 h-[64px] shadow-lg flex items-center justify-between">
        <h1 className="text-xl font-semibold">Project Dashboard</h1>

        <div className="flex items-center gap-2">
        <button
          onClick={toggleTheme}
          className="px-4 py-2 rounded-lg bg-gray-300 dark:bg-gray-600 text-black dark:text-white hover:bg-gray-400 dark:hover:bg-gray-500 transition-colors duration-200 font-medium"
        >
          {mounted ? (theme === 'dark' ? '☀️' : '🌙') : '🌙'}
        </button>
        <LogoutButton />
        </div>
      </header> 

      <main className="flex-1 flex flex-col">
        {children}
      </main>

      <footer className="text-center text-gray-500 dark:text-gray-400 text-sm py-6 border-t border-gray-300 dark:border-gray-700">
        © 2025 Katie Griffiths. Made with ❤️
      </footer>
    </div>
  );
}