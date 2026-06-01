"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  maxOpacity: number;
  life: number;
  maxLife: number;
  gold: boolean;
}

export default function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = window.innerWidth;
    let H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;

    const COUNT = 80;
    const particles: Particle[] = [];

    const spawn = (scatter = false): Particle => ({
      x: Math.random() * W,
      y: scatter ? Math.random() * H : H + 20,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(Math.random() * 0.35 + 0.08),
      size: Math.random() * 1.8 + 0.3,
      opacity: 0,
      maxOpacity: Math.random() * 0.35 + 0.08,
      life: 0,
      maxLife: Math.random() * 400 + 200,
      gold: Math.random() > 0.4,
    });

    for (let i = 0; i < COUNT; i++) {
      const p = spawn(true);
      p.life = Math.random() * p.maxLife;
      particles.push(p);
    }

    let mouseX = W / 2;
    let mouseY = H / 2;
    const onMouse = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener("mousemove", onMouse, { passive: true });

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.life++;

        // Gentle mouse drift
        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200) {
          p.vx += (dx / dist) * 0.0008;
          p.vy += (dy / dist) * 0.0008;
        }

        p.x += p.vx;
        p.y += p.vy;

        const ratio = p.life / p.maxLife;
        if (ratio < 0.15) p.opacity = (ratio / 0.15) * p.maxOpacity;
        else if (ratio > 0.75) p.opacity = ((1 - ratio) / 0.25) * p.maxOpacity;
        else p.opacity = p.maxOpacity;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.gold
          ? `rgba(201, 168, 76, ${p.opacity})`
          : `rgba(240, 235, 220, ${p.opacity * 0.5})`;
        ctx.fill();

        if (p.life >= p.maxLife || p.y < -10) {
          particles[i] = spawn();
        }
      }

      animId = requestAnimationFrame(draw);
    };
    draw();

    const onResize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W;
      canvas.height = H;
    };
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 5, mixBlendMode: "screen", opacity: 0.9 }}
    />
  );
}
