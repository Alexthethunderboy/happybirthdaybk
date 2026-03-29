"use client";

import { motion, Variants } from "framer-motion";

export default function MessageSection() {
  const finalMessage = "I genuinely wish for your blessings, wealth and success, I believe you’re meant for greatness and I’m not even glazing, just being in your presence is rejuvenating. I hope you embrace the beauty that is you, enjoy your new year and the vitality that would certainly come with it - Alex";
  
  // Breaking the message into words for the typewriter effect
  const words = finalMessage.split(" ");

  const container: Variants = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.3 * i },
    }),
  };

  const child: Variants = {
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      filter: "blur(10px)",
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 100,
      },
    },
  };

  return (
    <section className="py-[15vh] md:py-[20vh] px-6 max-w-5xl mx-auto flex flex-col items-center justify-center text-center relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-primary/20" />
      
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: true, margin: "-10%" }}
        className="mb-24 mt-16"
      >
        <p className="font-serif text-3xl md:text-5xl leading-relaxed md:leading-[1.4] text-foreground/80">
          I’ve never been good at writing letters but you’re special to me so I had to try. You’re an amazing, beautiful and smart woman (of course you know already), I admired you, I admire your resilience, your strength, your resolve.
        </p>
        <p className="font-serif text-3xl md:text-5xl leading-relaxed md:leading-[1.4] text-foreground/80 mt-12">
          The world would always throw problems and I am always confident in your ability to overcome them. I don’t do wishes but today...
        </p>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-20%" }}
        className="font-serif text-4xl md:text-6xl lg:text-7xl leading-tight text-primary font-medium"
      >
        {words.map((word, index) => (
          <motion.span variants={child} key={index} className="inline-block mr-3 md:mr-4 mb-2 md:mb-4">
            {word}
          </motion.span>
        ))}
      </motion.div>
    </section>
  );
}
