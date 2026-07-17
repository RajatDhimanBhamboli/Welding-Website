"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  fadeSpeed: number;
  color: string;
}

export default function SparkParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];

    // Set canvas sizes
    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Color palette matching hot welding sparks
    const sparkColors = [
      "rgba(255, 95, 0, ",   // Brand Orange
      "rgba(251, 191, 36, ",  // Gold / Amber
      "rgba(245, 158, 11, ",  // Warm Yellow
      "rgba(239, 68, 68, "    // Bright Red
    ];

    const createParticle = (): Particle => {
      const w = canvas.width;
      const h = canvas.height;
      return {
        x: Math.random() * w,
        y: h + Math.random() * 20, // start slightly below screen
        size: Math.random() * 2 + 0.8,
        speedY: -(Math.random() * 1.5 + 0.5), // float upwards
        speedX: (Math.random() - 0.5) * 0.6, // slight sway
        opacity: Math.random() * 0.7 + 0.3,
        fadeSpeed: Math.random() * 0.003 + 0.001,
        color: sparkColors[Math.floor(Math.random() * sparkColors.length)]
      };
    };

    // Initialize initial batch
    for (let i = 0; i < 40; i++) {
      particles.push(createParticle());
      // offset Y to distribute evenly on start
      particles[i].y = Math.random() * canvas.height;
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw and update particles
      particles.forEach((p, idx) => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.opacity -= p.fadeSpeed;

        // Draw glowing circles
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.opacity})`;
        
        // Add slight shadow blur to make it glow
        ctx.shadowBlur = p.size * 3;
        ctx.shadowColor = "rgba(251, 191, 36, 0.5)";
        ctx.fill();

        // Recycle faded particles
        if (p.opacity <= 0 || p.y < 0 || p.x < 0 || p.x > canvas.width) {
          particles[idx] = createParticle();
        }
      });

      // Reset shadow blur to avoid performance penalty for other drawing operations (good practice)
      ctx.shadowBlur = 0;

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full pointer-events-none z-0 mix-blend-screen opacity-70"
    />
  );
}
