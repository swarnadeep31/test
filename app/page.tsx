"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

import Todo from "@/components/Todo";
import Counter from "@/components/counter";
import CharCounter from "@/components/CharCounter";
import Theme from "@/components/ToggleTheme";
import SearchFilterList from "@/components/SearchFilterList";
import Otp from "@/components/OtpInput";
import Pagination from "@/components/Pagination";

export default function Home() {
  const [activeComponent, setActiveComponent] = useState<string | null>(null);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6">
      {/* Buttons */}
      <div className="flex gap-4 flex-wrap justify-center">
        <Button onClick={() => setActiveComponent("todo")}>Todo</Button>

        <Button onClick={() => setActiveComponent("counter")}>Counter</Button>

        <Button onClick={() => setActiveComponent("char")}>Char Counter</Button>

        <Button onClick={() => setActiveComponent("theme")}>
          Theme Toggle
        </Button>
        <Button onClick={() => setActiveComponent("search")}>
          Search + Filter
        </Button>
        <Button onClick={() => setActiveComponent("OTP")}>
          Otp Input
        </Button>
        <Button onClick={() => setActiveComponent("Pagination")}>
          Pagination
        </Button>
      </div>

      {/* Modal */}
      {activeComponent && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black/50 z-50"
          onClick={() => setActiveComponent(null)}>
          <div
            className="relative bg-white dark:bg-gray-800 
                       w-3/4 h-3/4 
                       rounded-2xl shadow-2xl p-6 overflow-auto"
            onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <Button
              onClick={() => setActiveComponent(null)}
              className="absolute top-4 right-4 bg-red-500 text-white">
              X
            </Button>

            {/* Dynamic Content */}
            {activeComponent === "todo" && <Todo />}
            {activeComponent === "counter" && <Counter />}
            {activeComponent === "char" && <CharCounter />}
            {activeComponent === "theme" && <Theme />}
            {activeComponent === "search" && <SearchFilterList/>}
            {activeComponent === "OTP" && <Otp/>}
            {activeComponent === "Pagination" && <Pagination/>}
          </div>
        </div>
      )}
    </div>
  );
}
