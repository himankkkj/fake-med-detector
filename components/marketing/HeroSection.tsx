'use client';

import React, { useRef, useCallback, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';

const VantaNetBackground = dynamic(() => import("@/components/VantaNetBackground"), { ssr: false });
import StatsRow from './StatsRow';

// Spring config — gentle, buttery follow-through
const SPRING = { stiffness: 60, damping: 20, mass: 1 };

export default function HeroSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const router = useRouter();

    // Raw normalised mouse position: −1 → +1 from center
    const rawX = useMotionValue(0);
    const rawY = useMotionValue(0);

    // Spring-smoothed versions
    const springX = useSpring(rawX, SPRING);
    const springY = useSpring(rawY, SPRING);

    // ── Derived parallax transforms ─────────────────────────────────────────
    // Background layer  → ±4px / ±3px  (slowest)
    // (Variables removed as they are no longer used currently affecting the VantaBackground position directly)
    // Dashboard preview → ±10px / ±8px (fastest)
    const dashX = useTransform(springX, [-1, 1], [-10, 10]);
    const dashY = useTransform(springY, [-1, 1], [-8, 8]);
    // Hero text         → ±2px / ±1.5px (almost static)
    const txtX = useTransform(springX, [-1, 1], [-2, 2]);
    const txtY = useTransform(springY, [-1, 1], [-1.5, 1.5]);
    // ────────────────────────────────────────────────────────────────────────

    // Attach mouse listeners only on pointer-fine (desktop) devices
    const onMouseMove = useCallback((e: MouseEvent) => {
        if (!sectionRef.current) return;
        const rect = sectionRef.current.getBoundingClientRect();
        rawX.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
        rawY.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
    }, [rawX, rawY]);

    const onMouseLeave = useCallback(() => {
        rawX.set(0);
        rawY.set(0);
    }, [rawX, rawY]);

    useEffect(() => {
        if (typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches) {
            const el = sectionRef.current;
            el?.addEventListener('mousemove', onMouseMove as EventListenerOrEventListenerObject);
            el?.addEventListener('mouseleave', onMouseLeave as EventListenerOrEventListenerObject);
            return () => {
                el?.removeEventListener('mousemove', onMouseMove as EventListenerOrEventListenerObject);
                el?.removeEventListener('mouseleave', onMouseLeave as EventListenerOrEventListenerObject);
            };
        }
    }, [onMouseMove, onMouseLeave]);

    return (
        <section
            ref={sectionRef}
            className="relative min-h-screen overflow-hidden flex items-center justify-center px-6 pt-36 pb-16 bg-[#0A0F1C]"
        >
            <VantaNetBackground />

            {/* Readability Overlay — Soft radial mask for text focus */}
            <div
                className="absolute inset-0 pointer-events-none z-0"
                style={{
                    background: 'radial-gradient(circle at left center, rgba(10,15,28,0.95) 0%, rgba(10,15,28,0.6) 40%, transparent 70%)',
                }}
            />

            {/* Bottom Fade Transition — Smooth mesh into the next section */}
            <div
                className="absolute bottom-0 left-0 w-full h-[160px] z-10 pointer-events-none"
                style={{
                    background: 'linear-gradient(to bottom, transparent, rgba(10,15,28,0.7))',
                }}
            />

            {/* ── Content grid ──────────────────────────────────────────────────── */}
            <div className="relative z-10 w-full max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                {/* Left Column — Hero text (very subtle ±2px/±1.5px) */}
                <motion.div style={{ x: txtX, y: txtY, willChange: 'transform', backfaceVisibility: 'hidden' }}>

                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, ease: 'easeOut', delay: 1.6 }}
                        className="flex mb-4"
                    >
                        <span
                            className="inline-flex items-center gap-1.5 text-[12px] font-body font-medium text-[#06B6D4] tracking-wide"
                            style={{
                                padding: '4px 12px',
                                borderRadius: '6px',
                                background: 'rgba(6, 182, 212, 0.08)',
                                border: '1px solid rgba(6, 182, 212, 0.15)',
                            }}
                        >
                            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            AI-Powered Medicine Verification
                        </span>
                    </motion.div>

                    {/* Headline - CSS typing mask approach using width & whiteSpace */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.2, delay: 1.8 }}
                    >
                        <h1
                            className="font-display font-bold tracking-tight text-white leading-[1.1] md:leading-[1.15]"
                            style={{ fontSize: 'clamp(40px, 5vw, 64px)' }}
                        >
                            <motion.span
                                initial={{ clipPath: 'inset(0 100% 0 0)' }}
                                animate={{ clipPath: 'inset(0 0% 0 0)' }}
                                transition={{ duration: 0.8, delay: 1.8, ease: "linear" }}
                                className="block"
                            >
                                Detect Fake Medicines
                            </motion.span>
                            <motion.span
                                initial={{ clipPath: 'inset(0 100% 0 0)' }}
                                animate={{ clipPath: 'inset(0 0% 0 0)' }}
                                transition={{ duration: 0.6, delay: 2.6, ease: "linear" }}
                                style={{
                                    display: 'block',
                                    background: 'linear-gradient(135deg, #2563EB, #06B6D4)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text',
                                }}
                            >
                                Using AI Verification
                            </motion.span>
                        </h1>
                    </motion.div>

                    {/* Subtext */}
                    <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: 'easeOut', delay: 3.4 }}
                        className="font-body text-[#94A3B8] max-w-[500px] leading-relaxed"
                        style={{ fontSize: '16px', marginTop: '24px' }}
                    >
                        Protect patients from counterfeit drugs using AI packaging analysis
                        and hologram verification.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: 'easeOut', delay: 3.6 }}
                        className="flex items-center gap-4 flex-wrap"
                        style={{ marginTop: '32px' }}
                    >
                        {/* Primary Animated CTA Button */}
                        <motion.button
                            whileHover={{ y: -2, scale: 1.04 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => router.push('/scan')}
                            aria-label="Start Medicine Scan"
                            className="relative group rounded-[12px] p-[2px] overflow-hidden"
                            style={{
                                boxShadow: '0 0 18px rgba(37,99,235,0.45)',
                                willChange: 'transform, opacity',
                                transform: 'translateZ(0)',
                                backfaceVisibility: 'hidden',
                                pointerEvents: 'auto',
                                transition: 'transform 0.18s ease, box-shadow 0.18s ease',
                            }}
                        >
                            {/* Animated Gradient Border... */}
                            <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_0_340deg,#3B82F6_360deg)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 group-hover:animate-border-spin" />

                            <div className="absolute inset-0 bg-[rgba(255,255,255,0.08)] opacity-100 group-hover:opacity-0 transition-opacity duration-300 rounded-[12px]" />

                            <div className="relative flex items-center justify-center gap-3 px-8 h-[48px] sm:h-[52px] rounded-[10px] transition-all duration-300 group-hover:shadow-[0_0_24px_rgba(37,99,235,0.55)] z-10 w-full"
                                style={{
                                    background: 'linear-gradient(135deg, #2563EB, #0EA5E9)'
                                }}
                            >
                                <svg
                                    className="w-5 h-5 text-white transition-transform duration-300 group-hover:scale-110"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                    aria-hidden="true"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                                <span className="text-[16px] font-body font-semibold text-white tracking-wide">
                                    Start Scan
                                </span>
                            </div>
                        </motion.button>

                        <motion.button
                            whileHover={{ y: -2, scale: 1.02, backgroundColor: 'rgba(31, 41, 55, 0.6)' }}
                            whileTap={{ scale: 0.98 }}
                            aria-label="Learn How It Works"
                            className="px-7 py-3 text-[15px] font-body font-medium text-white rounded-[10px]"
                            style={{
                                background: 'rgba(17, 24, 39, 0.4)',
                                border: '1px solid rgba(255, 255, 255, 0.08)',
                                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                                willChange: 'transform, opacity',
                                transform: 'translateZ(0)',
                                backfaceVisibility: 'hidden',
                                pointerEvents: 'auto',
                                transition: 'transform 0.18s ease, box-shadow 0.18s ease, background-color 0.18s ease',
                            }}
                        >
                            How It Works
                        </motion.button>
                    </motion.div>

                    {/* Stats Row */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: 'easeOut', delay: 3.7 }}
                    >
                        <StatsRow />
                    </motion.div>
                </motion.div>

                {/* Right Column — Dashboard Preview (±10px / ±8px — most depth) */}
                <motion.div
                    initial={{ opacity: 0, x: 80, scale: 0.96 }}
                    whileInView={{ opacity: 1, x: 0, scale: 1 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.7, ease: 'easeOut', delay: 1.8 }}
                    className="relative w-full max-w-[500px] mx-auto lg:ml-auto"
                    style={{ x: dashX, y: dashY, willChange: 'transform', backfaceVisibility: 'hidden' }}
                >
                    {/* Ambient radial lighting behind card */}
                    <div
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] rounded-full pointer-events-none -z-10"
                        style={{
                            background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 60%)',
                            filter: 'blur(80px)'
                        }}
                    />

                    {/* Dashboard Card */}
                    <div
                        className="relative rounded-2xl overflow-hidden flex flex-col"
                        style={{
                            background: 'linear-gradient(180deg, rgba(13,18,30,0.95) 0%, rgba(5,8,15,0.95) 100%)',
                            border: '1px solid rgba(255,255,255,0.04)',
                            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.4), 0 20px 30px -5px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)',
                            backdropFilter: 'blur(12px)',
                        }}
                    >
                        {/* Title Bar */}
                        <div className="h-12 w-full border-b border-[rgba(255,255,255,0.06)] flex items-center px-4 gap-3 bg-[rgba(0,0,0,0.2)]">
                            <div className="flex gap-1.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                                <div className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                                <div className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                            </div>
                            <span className="text-[12px] font-body font-medium text-[#94A3B8] ml-2">Scan Result Panel</span>
                        </div>

                        {/* Body */}
                        <div className="p-6 flex flex-col gap-5">
                            {/* Scan Area */}
                            <div className="w-full h-32 rounded-lg bg-[#0A0F1C] border border-[#1F2937] flex items-center justify-center relative overflow-hidden">
                                <motion.div
                                    initial={{ y: -10 }}
                                    animate={{ y: 140 }}
                                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                                    className="absolute top-0 left-0 w-full h-[1px] bg-[#06B6D4] shadow-[0_0_15px_2px_#06B6D4] z-10 opacity-70 will-change-transform"
                                />
                                <div className="w-24 h-16 border-2 border-[#10B981]/50 rounded text-black font-mono text-[10px] flex items-end justify-start p-1 bg-[#10B981]/5 shadow-[inset_0_0_10px_rgba(16,185,129,0.2)]">
                                    <span className="text-[#10B981]">[ANALYSIS]</span>
                                </div>
                            </div>

                            {/* Data Rows */}
                            <div className="flex flex-col gap-3">
                                <div className="flex justify-between items-center rounded bg-[#1F2937]/30 px-3 py-2 border border-[#1F2937]/50">
                                    <span className="text-[#94A3B8] text-[13px]">Packaging Analysis</span>
                                    <span className="text-[#10B981] text-[13px] font-bold bg-[#10B981]/20 px-2 py-0.5 rounded">REAL</span>
                                </div>
                                <div className="flex justify-between items-center rounded bg-[#1F2937]/30 px-3 py-2 border border-[#1F2937]/50">
                                    <span className="text-[#94A3B8] text-[13px]">Hologram Check</span>
                                    <span className="text-[#3B82F6] text-[13px] font-bold bg-[#3B82F6]/20 px-2 py-0.5 rounded">PASS</span>
                                </div>
                                <div className="flex justify-between items-center rounded bg-[#1F2937]/30 px-3 py-2 border border-[#1F2937]/50">
                                    <span className="text-[#94A3B8] text-[13px]">Sensor Value</span>
                                    <span className="text-white font-mono text-[13px]">742</span>
                                </div>
                            </div>

                            {/* Verdict */}
                            <div className="mt-2 text-center p-3 rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 relative overflow-hidden">
                                <span className="block text-[#10B981] text-[10px] uppercase font-bold tracking-widest mb-1 opacity-80">Final Verdict</span>
                                <span className="text-white font-bold text-lg tracking-wide drop-shadow-md">AUTHENTIC MEDICINE</span>
                            </div>
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
