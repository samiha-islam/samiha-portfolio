"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function Navbar() {
   const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedMode = localStorage.getItem("darkMode");

    if (savedMode === "true") {
      document.documentElement.classList.add("dark");
      setDarkMode(true);
    }
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;

    setDarkMode(newMode);
    localStorage.setItem("darkMode", String(newMode));

    if (newMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }; 

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-secondary bg-surface/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-1 px-6 py-3 md:flex-row md:gap-3">

        <a
          href="#home"
          className="text-lg font-black tracking-wide text-heading"
        >
          Samiha
        </a>

        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs md:gap-x-5 md:text-sm">

          <a
            href="#about"
            className="font-semibold text-text transition hover:text-primary active:text-[#0C6B62]"
          >
            About
          </a>

          <a
            href="#skills"
            className="font-semibold text-text transition hover:text-primary active:text-[#0C6B62]"
          >
            Skills
          </a>

          <a
            href="#education"
            className="font-semibold text-text transition hover:text-primary active:text-[#0C6B62]"
          >
            Education
          </a>

          <a
            href="#projects"
            className="font-semibold text-text transition hover:text-primary active:text-[#0C6B62]"
          >
            Projects
          </a>

          <a
            href="#contact"
            className="font-semibold text-text transition hover:text-primary active:text-[#0C6B62]"
          >
            Contact
          </a>
        
          <button
            onClick={toggleDarkMode}
            className="ml-1 p-1 text-primary transition hover:scale-110"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

        </div>
      </div>
    </nav>
  );
}