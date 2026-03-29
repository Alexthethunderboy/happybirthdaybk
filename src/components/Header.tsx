"use client";

import { useTheme } from "@/components/ThemeProvider";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export default function Header() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <header className="fixed top-0 left-0 right-0 z-50 h-20 flex items-center justify-end px-8 pointer-events-none" />;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-20 flex items-center justify-end px-8 pointer-events-none mix-blend-difference">
      <button
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        className="p-3 rounded-full backdrop-blur-md bg-white/5 border border-white/10 hover:bg-white/10 transition-colors pointer-events-auto text-[#F9F6F0] interactive-hover mix-blend-difference"
        aria-label="Toggle Theme"
      >
        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
      </button>
    </header>
  );
}
