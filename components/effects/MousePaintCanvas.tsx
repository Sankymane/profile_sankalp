"use client";

import { useEffect, useRef } from "react";

interface InkNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  createdAt: number;
  seed: number;
  mintHint: boolean;
}

const FADE_DURATION_MS = 1350;

export default function MousePaintCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const nodes: InkNode[] = [];
    let lastX = -999;
    let lastY = -999;
    let rafId = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const spawnInkCluster = (x: number, y: number, dx: number, dy: number) => {
      const now = performance.now();
      const speed = Math.min(Math.hypot(dx, dy), 48);
      const baseRadius = 18 + speed * 0.65;

      nodes.push({
        x,
        y,
        vx: dx * 0.035 + (Math.random() - 0.5) * 0.45,
        vy: dy * 0.035 + (Math.random() - 0.5) * 0.45,
        radius: baseRadius,
        createdAt: now,
        seed: Math.random() * Math.PI * 2,
        mintHint: Math.random() < 0.28,
      });

      if (speed > 6) {
        nodes.push({
          x: x + (Math.random() - 0.5) * 18,
          y: y + (Math.random() - 0.5) * 18,
          vx: (Math.random() - 0.5) * 0.7,
          vy: (Math.random() - 0.5) * 0.7,
          radius: 7 + Math.random() * 11,
          createdAt: now,
          seed: Math.random() * Math.PI * 2,
          mintHint: Math.random() < 0.35,
        });
      }

      if (nodes.length > 160) {
        nodes.splice(0, nodes.length - 160);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const x = e.clientX;
      const y = e.clientY;
      if (lastX === -999) {
        lastX = x;
        lastY = y;
      }
      const dx = x - lastX;
      const dy = y - lastY;
      const dist = Math.hypot(dx, dy);

      if (dist >= 4) {
        const steps = Math.min(Math.ceil(dist / 12), 4);
        for (let i = 1; i <= steps; i++) {
          const t = i / steps;
          spawnInkCluster(lastX + dx * t, lastY + dy * t, dx / steps, dy / steps);
        }
        lastX = x;
        lastY = y;
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const render = (now: number) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = nodes.length - 1; i >= 0; i--) {
        const node = nodes[i];
        const age = now - node.createdAt;
        if (age >= FADE_DURATION_MS) {
          nodes.splice(i, 1);
          continue;
        }

        const progress = age / FADE_DURATION_MS;
        const alpha = Math.pow(1 - progress, 1.85);
        node.x += node.vx * (1 - progress * 0.6);
        node.y += node.vy * (1 - progress * 0.6);
        const r = node.radius * (1 + progress * 0.55);

        // Deep studio emerald-shadow ink brushstroke
        const grad = ctx.createRadialGradient(node.x, node.y, r * 0.08, node.x, node.y, r);
        grad.addColorStop(0, `rgba(4, 22, 15, ${0.46 * alpha})`);
        if (node.mintHint) {
          grad.addColorStop(0.55, `rgba(20, 80, 58, ${0.24 * alpha})`);
        } else {
          grad.addColorStop(0.55, `rgba(7, 30, 21, ${0.30 * alpha})`);
        }
        grad.addColorStop(1, "rgba(4, 22, 15, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();

        const lobes = 7;
        for (let k = 0; k <= lobes; k++) {
          const angle = (k / lobes) * Math.PI * 2;
          const wobble = 1 + 0.14 * Math.sin(angle * 3 + node.seed + progress * 2.5);
          const px = node.x + Math.cos(angle) * r * wobble;
          const py = node.y + Math.sin(angle) * r * wobble;
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-40"
    />
  );
}
