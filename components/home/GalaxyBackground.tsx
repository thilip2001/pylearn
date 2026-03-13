'use client';

import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  z: number;      // depth (parallax)
  radius: number;
  opacity: number;
  twinkleSpeed: number;
  twinkleOffset: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  opacity: number;
  life: number;
  maxLife: number;
}

const COLORS = [
  'rgba(255,255,255,',
  'rgba(199,210,254,', // indigo-200
  'rgba(221,214,254,', // violet-200
  'rgba(249,168,212,', // pink-200
];

function randomBetween(a: number, b: number) {
  return a + Math.random() * (b - a);
}

export function GalaxyBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let stars: Star[] = [];
    let shooters: ShootingStar[] = [];
    let shooterTimer = 0;
    let w = 0;
    let h = 0;
    let t = 0;

    const NUM_STARS = 260;

    function resize() {
      w = canvas!.width  = window.innerWidth;
      h = canvas!.height = window.innerHeight;
      buildStars();
    }

    function buildStars() {
      stars = Array.from({ length: NUM_STARS }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: randomBetween(0.2, 1),
        radius: randomBetween(0.3, 1.8),
        opacity: randomBetween(0.4, 1),
        twinkleSpeed: randomBetween(0.4, 1.6),
        twinkleOffset: Math.random() * Math.PI * 2,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      }));
    }

    function spawnShooter() {
      const angle = randomBetween(20, 50) * (Math.PI / 180);
      const speed = randomBetween(6, 12);
      shooters.push({
        x:       randomBetween(0, w * 0.8),
        y:       randomBetween(0, h * 0.3),
        vx:      Math.cos(angle) * speed,
        vy:      Math.sin(angle) * speed,
        len:     randomBetween(60, 140),
        opacity: 1,
        life:    0,
        maxLife: randomBetween(40, 70),
      });
    }

    function draw() {
      t++;
      ctx!.clearRect(0, 0, w, h);

      // ── nebula glows ──────────────────────────────────────────────────────
      const glows = [
        { cx: w * 0.2,  cy: h * 0.3,  r: w * 0.35, c1: 'rgba(99,102,241,0.18)',  c2: 'transparent' },
        { cx: w * 0.75, cy: h * 0.6,  r: w * 0.3,  c1: 'rgba(124,58,237,0.14)',  c2: 'transparent' },
        { cx: w * 0.5,  cy: h * 0.15, r: w * 0.25, c1: 'rgba(219,39,119,0.08)',  c2: 'transparent' },
      ];
      for (const g of glows) {
        const grad = ctx!.createRadialGradient(g.cx, g.cy, 0, g.cx, g.cy, g.r);
        grad.addColorStop(0, g.c1);
        grad.addColorStop(1, g.c2);
        ctx!.fillStyle = grad;
        ctx!.beginPath();
        ctx!.arc(g.cx, g.cy, g.r, 0, Math.PI * 2);
        ctx!.fill();
      }

      // ── stars ─────────────────────────────────────────────────────────────
      for (const s of stars) {
        const twinkle = 0.5 + 0.5 * Math.sin(t * s.twinkleSpeed * 0.04 + s.twinkleOffset);
        const alpha   = s.opacity * (0.4 + 0.6 * twinkle);
        const r       = s.radius * s.z * (0.7 + 0.3 * twinkle);

        // glow for bright stars
        if (alpha > 0.7 && r > 1) {
          const glow = ctx!.createRadialGradient(s.x, s.y, 0, s.x, s.y, r * 4);
          glow.addColorStop(0, `${s.color}${(alpha * 0.4).toFixed(2)})`);
          glow.addColorStop(1, `${s.color}0)`);
          ctx!.fillStyle = glow;
          ctx!.beginPath();
          ctx!.arc(s.x, s.y, r * 4, 0, Math.PI * 2);
          ctx!.fill();
        }

        ctx!.beginPath();
        ctx!.arc(s.x, s.y, Math.max(0.2, r), 0, Math.PI * 2);
        ctx!.fillStyle = `${s.color}${alpha.toFixed(2)})`;
        ctx!.fill();
      }

      // ── shooting stars ────────────────────────────────────────────────────
      shooterTimer++;
      if (shooterTimer > randomBetween(120, 240)) {
        shooterTimer = 0;
        spawnShooter();
      }

      shooters = shooters.filter((s) => s.life < s.maxLife);
      for (const s of shooters) {
        s.life++;
        s.x += s.vx;
        s.y += s.vy;
        const progress = s.life / s.maxLife;
        const alpha    = (1 - progress) * 0.9;

        const grad = ctx!.createLinearGradient(s.x, s.y, s.x - s.vx * (s.len / 8), s.y - s.vy * (s.len / 8));
        grad.addColorStop(0, `rgba(255,255,255,${alpha.toFixed(2)})`);
        grad.addColorStop(0.4, `rgba(199,210,254,${(alpha * 0.5).toFixed(2)})`);
        grad.addColorStop(1, 'rgba(199,210,254,0)');

        ctx!.strokeStyle = grad;
        ctx!.lineWidth   = 1.5;
        ctx!.beginPath();
        ctx!.moveTo(s.x, s.y);
        ctx!.lineTo(s.x - s.vx * (s.len / 8), s.y - s.vy * (s.len / 8));
        ctx!.stroke();
      }

      animId = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize);
    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
