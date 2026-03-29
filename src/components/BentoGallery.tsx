"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";

function TiltImageCard({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  
  // Parallax subtle shift for the image itself
  const yParallax = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden rounded-4xl cursor-default group perspective-[1000px] bg-secondary/20 ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true, margin: "-10%" }}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="w-full h-full relative z-10"
      >
        <div className="absolute inset-0 bg-black/10 transition-colors duration-500 group-hover:bg-transparent z-20 pointer-events-none" />
        <motion.div style={{ y: yParallax }} className="w-full h-[120%] relative -top-[10%]">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-110"
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function TextCard({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={`relative p-8 md:p-12 flex flex-col justify-center rounded-4xl bg-secondary text-primary overflow-hidden ${className}`}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      viewport={{ once: true, margin: "-10%" }}
    >
      <div className="relative z-10">{children}</div>
      <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
    </motion.div>
  );
}

export default function BentoGallery() {
  return (
    <section className="py-32 px-4 md:px-8 max-w-[1600px] mx-auto w-full">
      <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[350px] gap-4 md:gap-6">
        
        {/* Card 1: Large Image */}
        <TiltImageCard src="/photos/bk2.jpg" alt="BK 2" className="md:col-span-2 md:row-span-2" />
        
        {/* Card 2: Date Text */}
        <TextCard className="md:col-span-1 md:row-span-1 items-center text-center">
          <h2 className="font-serif text-4xl">April 6, 2004</h2>
        </TextCard>

        {/* Card 3: Tall Image */}
        <TiltImageCard src="/photos/bk1.jpg" alt="BK 1" className="md:col-span-1 md:row-span-2" />

        {/* Card 4: Horizontal Image */}
        <TiltImageCard src="/photos/bk4.jpg" alt="BK 4" className="md:col-span-2 md:row-span-1" />

        {/* Card 5: Text Quote */}
        <TextCard className="md:col-span-2 md:row-span-1 bg-primary! text-secondary!" delay={0.2}>
          <p className="font-serif text-3xl leading-relaxed italic">
            "You’re an amazing, beautiful and smart woman..."
          </p>
        </TextCard>

        {/* Card 6: Square Image */}
        <TiltImageCard src="/photos/bk5.jpg" alt="BK 5" className="md:col-span-1 md:row-span-1" />

        {/* Card 7: Text Milestones */}
        <TextCard className="md:col-span-1 md:row-span-1">
          <ul className="space-y-6 font-sans text-lg tracking-wider uppercase flex flex-col justify-center h-full">
            <li className="flex items-center gap-4"><span className="w-1.5 h-1.5 rounded-full bg-primary outline outline-offset-4 outline-1 outline-primary/30" /> Resilience</li>
            <li className="flex items-center gap-4"><span className="w-1.5 h-1.5 rounded-full bg-primary outline outline-offset-4 outline-1 outline-primary/30" /> Strength</li>
            <li className="flex items-center gap-4"><span className="w-1.5 h-1.5 rounded-full bg-primary outline outline-offset-4 outline-1 outline-primary/30" /> Resolve</li>
          </ul>
        </TextCard>

      </div>
    </section>
  );
}
