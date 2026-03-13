'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import VantaBackground from '../VantaBackground';

// ── Gradient orbs definitions ─────────────────────────────────────────────────
const orbs = [
    {
        style: { width: 900, height: 900, top: '-15%', left: '-10%' },
        color: 'rgba(59,130,246,0.18)',
        animate: { x: [0, 60, -40, 20, 0], y: [0, -30, 50, -20, 0] },
        duration: 28,
    },
    {
        style: { width: 800, height: 800, top: '10%', right: '-12%' },
        color: 'rgba(14,165,233,0.14)',
        animate: { x: [0, -50, 30, -20, 0], y: [0, 40, -60, 20, 0] },
        duration: 24,
    },
    {
        style: { width: 700, height: 700, bottom: '-20%', left: '30%' },
        color: 'rgba(99,102,241,0.16)',
        animate: { x: [0, 30, -20, 40, 0], y: [0, -40, 30, -10, 0] },
        duration: 32,
    },
];

// ── Particle dot configuration ────────────────────────────────────────────────
const PARTICLE_COUNT = 55;

export default function AnimatedBackground() {
    const containerRef = useRef<HTMLDivElement>(null);
    const cursorRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // ── Cursor spotlight (rAF) ────────────────────────────────────────────────
    const mousePos = useRef({ x: 0, y: 0 });
    const currentPos = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!containerRef.current) return;
            const r = containerRef.current.getBoundingClientRect();
            mousePos.current = { x: e.clientX - r.left, y: e.clientY - r.top };
        };
        window.addEventListener('mousemove', handleMouseMove);

        let rafId: number;
        const render = () => {
            currentPos.current.x += (mousePos.current.x - currentPos.current.x) * 0.05;
            currentPos.current.y += (mousePos.current.y - currentPos.current.y) * 0.05;
            if (cursorRef.current) {
                cursorRef.current.style.transform =
                    `translate(${currentPos.current.x}px, ${currentPos.current.y}px) translate(-50%, -50%)`;
            }
            rafId = requestAnimationFrame(render);
        };

        if (containerRef.current) {
            const r = containerRef.current.getBoundingClientRect();
            currentPos.current = mousePos.current = { x: r.width / 2, y: r.height / 2 };
        }
        rafId = requestAnimationFrame(render);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            cancelAnimationFrame(rafId);
        };
    }, []);

    // ── Canvas particle field (Part 6) ────────────────────────────────────────
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const resize = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        };
        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(canvas);

        // Initialise particles
        type Particle = {
            x: number; y: number;
            vx: number; vy: number;
            radius: number;
            alpha: number; targetAlpha: number;
            fadeSpeed: number;
        };

        const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.25,
            vy: (Math.random() - 0.5) * 0.25,
            radius: Math.random() * 1.2 + 0.3,
            alpha: 0,
            targetAlpha: Math.random() * 0.3 + 0.05,
            fadeSpeed: Math.random() * 0.004 + 0.002,
        }));

        let animId: number;
        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (const p of particles) {
                // Drift
                p.x += p.vx;
                p.y += p.vy;
                // Wrap edges
                if (p.x < 0) p.x = canvas.width;
                if (p.x > canvas.width) p.x = 0;
                if (p.y < 0) p.y = canvas.height;
                if (p.y > canvas.height) p.y = 0;
                // Fade in/out toward target alpha
                if (Math.abs(p.alpha - p.targetAlpha) < 0.002) {
                    p.targetAlpha = Math.random() * 0.3 + 0.02;
                }
                p.alpha += (p.targetAlpha - p.alpha) * p.fadeSpeed;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(148, 163, 184, ${p.alpha})`;
                ctx.fill();
            }
            animId = requestAnimationFrame(draw);
        };
        animId = requestAnimationFrame(draw);

        return () => {
            ro.disconnect();
            cancelAnimationFrame(animId);
        };
    }, []);

    return (
        <div ref={containerRef} className="absolute inset-0 -z-10 overflow-hidden bg-[#0A0F1C]">

            {/* Layer 0: Vanta.NET animated neural-network (deepest — behind everything) */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <VantaBackground />
            </div>

            {/* Layer 1: Dark gradient base */}
            <div
                className="absolute inset-0 pointer-events-none z-[1]"
                style={{ background: 'linear-gradient(180deg, rgba(10,15,28,0.55) 0%, rgba(13,19,38,0.45) 50%, rgba(17,24,39,0.55) 100%)' }}
            />

            {/* Layer 2: Animated gradient mesh orbs */}
            {orbs.map((orb, i) => (
                <motion.div
                    key={i}
                    className="absolute rounded-full pointer-events-none"
                    style={{
                        ...orb.style,
                        background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
                        filter: 'blur(80px)',
                        willChange: 'transform',
                    }}
                    animate={orb.animate}
                    transition={{ duration: orb.duration, ease: 'linear', repeat: Infinity, repeatType: 'loop' }}
                />
            ))}

            {/* Layer 3: Particle field (canvas) */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full pointer-events-none"
                style={{ opacity: 0.55 }}
            />

            {/* Layer 4a: Faint grid texture */}
            <div
                className="absolute inset-0 pointer-events-none opacity-[0.1]"
                style={{
                    backgroundImage: `
                        linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
                        linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)
                    `,
                    backgroundSize: '80px 80px',
                    maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 70%)',
                    WebkitMaskImage: 'radial-gradient(ellipse at center, black 20%, transparent 70%)',
                }}
            />

            {/* Layer 4b: SVG noise grain */}
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none mix-blend-overlay z-10">
                <svg width="100%" height="100%">
                    <filter id="noise">
                        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
                        <feColorMatrix type="matrix" values="1 0 0 0 0, 0 1 0 0 0, 0 0 1 0 0, 0 0 0 0.3 0" />
                    </filter>
                    <rect width="100%" height="100%" filter="url(#noise)" />
                </svg>
            </div>

            {/* Layer 5: Cursor spotlight (desktop only) */}
            <div
                ref={cursorRef}
                className="hidden md:block absolute top-0 left-0 pointer-events-none rounded-full z-20"
                style={{
                    width: 1000,
                    height: 1000,
                    background: 'radial-gradient(circle, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 30%, transparent 70%)',
                    filter: 'blur(60px)',
                    willChange: 'transform',
                }}
            />
        </div>
    );
}
