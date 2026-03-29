"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/components/ThemeProvider";

class Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  life: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 2 + 1; // Tiny stardust
    this.speedX = Math.random() * 1 - 0.5;
    this.speedY = Math.random() * -1.5 - 0.5; // Float upwards organically
    this.life = 1; // starting opacity
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.life -= 0.015; // Fade out slowly
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.shadowBlur = 8;
    ctx.shadowColor = `rgba(253, 241, 243, ${this.life})`; // Glow effect matching Peachy Pearl
    ctx.fillStyle = `rgba(253, 241, 243, ${this.life})`; // Core particle
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

export default function StardustTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    // Only run the heavy canvas logic in dark mode, and not on mobile screens
    if (theme !== "dark" || (typeof window !== "undefined" && window.matchMedia("(max-width: 768px)").matches)) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const particlesArray: Particle[] = [];
    let animationFrameId: number;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    // Initialize size
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const handleMouseMove = (e: MouseEvent) => {
      // Spawn standard stardust trail on movement randomly to keep it faint/tasteful
      if (Math.random() > 0.4) {
        particlesArray.push(new Particle(e.clientX, e.clientY));
      }
    };
    window.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw(ctx);
        if (particlesArray[i].life <= 0) {
          particlesArray.splice(i, 1);
          i--;
        }
      }
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      style={{ opacity: theme === 'dark' ? 1 : 0 }}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-9900 transition-opacity duration-1000 hidden md:block"
    />
  );
}
