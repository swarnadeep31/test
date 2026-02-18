"use client";

import { useEffect, useState } from "react";
import { Button } from "./ui/button";

export default function Theme() {
  const [mode, setMode] = useState<"light" | "dark">("light");

  useEffect(() => {
    if (mode === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [mode]);

  function toggleTheme() {
    if (mode === "light") {
      setMode("dark");
    } else {
      setMode("light");
    }
  }

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center
                 bg-gray-100 dark:bg-gray-900
                 transition-colors duration-300"
    >
      {/* Card */}
      <div
        className="p-10 rounded-2xl shadow-xl hover:shadow-2xl
                   bg-white dark:bg-gray-800
                   text-black dark:text-white
                   flex flex-col items-center gap-6
                   transition-all duration-300"
      >
        <h1 className="text-3xl font-bold">Theme Toggle</h1>

        <Button
          onClick={toggleTheme}
          className="px-6 py-3 rounded-full font-semibold
                     bg-blue-600 hover:bg-blue-700
                     dark:bg-yellow-400 dark:hover:bg-yellow-500
                     text-white dark:text-black
                     transition-all duration-300
                     transform hover:scale-105 active:scale-95"
        >
          {mode === "light" ? "🌙 Switch to Dark" : "☀️ Switch to Light"}
        </Button>
      </div>
    </div>
  );
}
