"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <motion.div 
        className="absolute inset-0 z-0"
        initial={{ scale: 1 }}
        animate={{ scale: 1.05 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <Image
          src="/photos/bk3.jpg"
          alt="BK Editorial Background"
          fill
          priority
          className="object-cover object-center"
          quality={100}
        />
        {/* Overlay to ensure text readability */}
        <div className="absolute inset-0 bg-black/30 mix-blend-multiply" />
      </motion.div>

      {/* Heading */}
      <motion.div 
        className="relative z-10 flex flex-col items-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
      >
        <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl tracking-tight text-[#F9F6F0] text-center px-4 leading-tight">
          Happy Birthday <br className="hidden md:block" />
          <span className="italic text-white/90">BK</span>
        </h1>
      </motion.div>
    </section>
  );
}
