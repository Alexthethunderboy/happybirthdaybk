"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

export default function Footer() {
  const [secondsOld, setSecondsOld] = useState<number | null>(null);

  useEffect(() => {
    // Exact birthdate: April 6th, 2004
    const birthDate = new Date("2004-04-06T00:00:00").getTime();
    
    const updateTicker = () => {
      const now = new Date().getTime();
      const differenceInSeconds = Math.floor((now - birthDate) / 1000);
      setSecondsOld(differenceInSeconds);
    };

    updateTicker();
    const intervalId = setInterval(updateTicker, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <footer className="py-16 md:py-24 border-t border-primary/10 flex flex-col items-center justify-center gap-6 text-foreground/70 bg-secondary/30 mt-16 relative overflow-hidden">
      <div className="absolute bottom-0 w-full h-1/2 bg-linear-to-t from-primary/5 to-transparent pointer-events-none" />
      <p className="font-sans text-xs md:text-sm tracking-[0.3em] uppercase z-10">
        Your exact age
      </p>
      <div className="h-px w-12 bg-primary/20 z-10" />
      <div className="font-mono text-sm md:text-base tracking-widest flex items-center gap-3 z-10 tabular-nums">
        <Heart size={14} className="text-primary animate-pulse fill-primary/20" />
        {secondsOld !== null ? secondsOld.toLocaleString() : "..."} SECONDS OF YOU
      </div>
    </footer>
  );
}
