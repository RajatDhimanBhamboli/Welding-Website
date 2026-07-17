"use client";

import { useEffect, useRef } from "react";

interface SparkParticle {
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  vx: number;
  vy: number;
  gravity: number;
  life: number;
  decay: number;
  size: number;
}

export default function SparkParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: SparkParticle[] = [];

    // Resize handler
    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Track mouse coordinates relative to canvas
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
      mouseRef.current.active = true;

      // Spawn a burst of sparks from the cursor
      if (Math.random() < 0.8) {
        for (let i = 0; i < 3; i++) {
          particles.push(
            createParticle(mouseRef.current.x, mouseRef.current.y, "cursor")
          );
        }
      }
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener("mousemove", handleMouseMove);
    canvas.parentElement?.addEventListener("mouseleave", handleMouseLeave);

    const createParticle = (x: number, y: number, source: "cursor" | "auto"): SparkParticle => {
      // Custom velocity ranges depending on source
      const angle = source === "cursor" 
        ? Math.random() * Math.PI * 2  // float out all around cursor
        : -Math.PI / 2 + (Math.random() - 0.5) * 0.8; // spray upwards from bottom welder

      const speed = source === "cursor" 
        ? Math.random() * 3 + 1
        : Math.random() * 7 + 3;

      return {
        x,
        y,
        prevX: x,
        prevY: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 0.08 + Math.random() * 0.06, // pull down
        life: 1.0,
        decay: Math.random() * 0.02 + 0.01,
        size: Math.random() * 1.5 + 1.0
      };
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 2. Update and Draw Particles
      particles.forEach((p, idx) => {
        // Save previous coordinates for motion blur lines
        p.prevX = p.x;
        p.prevY = p.y;

        // Apply physics
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity; // Gravity pull down
        p.vx *= 0.98;      // Air resistance
        p.vy *= 0.98;
        p.life -= p.decay;

        // Get color based on cooling temperature (Life)
        let color = "";
        if (p.life > 0.75) {
          color = `rgba(255, 255, 255, ${p.life})`; // White-hot
        } else if (p.life > 0.45) {
          color = `rgba(251, 191, 36, ${p.life})`; // Gold / Yellow
        } else if (p.life > 0.2) {
          color = `rgba(255, 95, 0, ${p.life})`;  // Orange spark
        } else {
          color = `rgba(239, 68, 68, ${p.life})`;  // Red cool-down
        }

        // Draw light streak line (motion blur effect)
        ctx.beginPath();
        ctx.moveTo(p.prevX, p.prevY);
        ctx.lineTo(p.x, p.y);
        ctx.strokeStyle = color;
        ctx.lineWidth = p.size;
        ctx.lineCap = "round";
        
        // Apply glow shadow
        ctx.shadowBlur = p.size * 5;
        ctx.shadowColor = "rgba(251, 191, 36, 0.6)";
        ctx.stroke();

        // Remove dead particles
        if (p.life <= 0 || p.y > canvas.height) {
          particles.splice(idx, 1);
        }
      });

      // Reset shadow blur to preserve performance
      ctx.shadowBlur = 0;

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      canvas.parentElement?.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full pointer-events-none z-0 mix-blend-screen opacity-90"
    />
  );
}
