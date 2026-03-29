"use client";

import { useState } from "react";
import { Music, X } from "lucide-react";
import { motion } from "framer-motion";

export default function AudioPlayer() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-4">
      <motion.div 
        initial={false}
        animate={{ 
          opacity: isModalOpen ? 1 : 0, 
          y: isModalOpen ? 0 : 20, 
          scale: isModalOpen ? 1 : 0.9,
          pointerEvents: isModalOpen ? "auto" : "none",
        }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="bg-background/80 backdrop-blur-md border border-secondary p-2 rounded-xl shadow-2xl w-[320px] mb-2 origin-bottom-right"
      >
        <iframe 
          style={{ borderRadius: "8px" }} 
          src="https://open.spotify.com/embed/track/0qO1vvKmRvBVH60KsfS8Gh?utm_source=generator&theme=0&autoplay=1" 
          width="100%" 
          height="152" 
          frameBorder="0" 
          allowFullScreen={false}
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
          loading="lazy"
        ></iframe>
      </motion.div>

      <button 
        onClick={() => setIsModalOpen(!isModalOpen)}
        className="w-14 h-14 flex items-center justify-center rounded-full bg-primary text-background shadow-lg transition-transform interactive-hover"
        aria-label="Toggle Music"
      >
        {isModalOpen ? <X size={24} /> : <Music size={24} />}
      </button>
    </div>
  );
}
