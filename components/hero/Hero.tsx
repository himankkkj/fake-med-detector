'use client';

import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

import VantaBackground from '../VantaBackground';

const StatCard = ({ value, label }: { value: string; label: string }) => (
    <motion.div
        whileHover={{ y: -6, boxShadow: '0 8px 30px rgba(6,182,212,0.15)' }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="flex flex-col items-center justify-center p-[24px] bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-[16px] backdrop-blur-[12px] shadow-[0_4px_24px_rgba(0,0,0,0.2)] transition-colors hover:bg-[rgba(255,255,255,0.05)] cursor-pointer"
    >
        <span className="text-[32px] font-bold font-display text-white mb-[8px] leading-none drop-shadow-md">{value}</span>
        <span className="text-[14px] font-body text-[#94A3B8] text-center leading-[1.2]">{label}</span>
    </motion.div>
);

const StatsRow = () => (
    <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-[24px] mt-[32px]">
        <StatCard value="98%" label="detection accuracy" />
        <StatCard value="3" label="verification layers" />
        <StatCard value="AI" label="packaging analysis" />
        <StatCard value="LDR" label="hologram authentication" />
    </div>
);

const CTAButtons = () => (
    <div className="flex flex-col sm:flex-row gap-[16px] justify-center mt-[40px]">
        <motion.button
            whileHover={{ y: -2, boxShadow: '0 6px 20px rgba(37,99,235,0.55)' }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="px-[20px] py-[12px] bg-[#2563EB] text-white rounded-[10px] font-medium transition-colors hover:bg-[#1D4ED8] shadow-[0_4px_14px_rgba(37,99,235,0.39)]"
        >
            Check Your Medicine
        </motion.button>
        <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="px-[20px] py-[12px] bg-transparent border border-[#E5E7EB] text-white rounded-[10px] font-medium transition-colors hover:bg-[rgba(255,255,255,0.05)]"
        >
            How It Works
        </motion.button>
    </div>
);

const HeroContent = () => (
    <div className="text-center flex flex-col items-center z-10 relative">
        <h1
            className="font-display font-bold text-white mb-[24px]"
            style={{
                fontSize: 'clamp(48px, 6vw, 72px)',
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
            }}
        >
            AI Fake<br />
            Medicine<br />
            Detection
        </h1>
        <p className="font-body text-[#94A3B8] text-[18px] max-w-[600px] mx-auto leading-[1.6] text-center">
            Protecting patients from counterfeit drugs using AI packaging analysis and hologram verification.
        </p>
        <CTAButtons />
    </div>
);

const HeroGlassPanel = ({ children }: { children: React.ReactNode }) => (
    <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 6, ease: 'easeInOut', repeat: Infinity }}
        className="relative w-full p-[48px] lg:p-[64px] bg-[rgba(2,6,23,0.3)] border border-[rgba(255,255,255,0.08)] backdrop-blur-[24px] rounded-[24px] shadow-[0_16px_40px_rgba(0,0,0,0.5),0_0_40px_rgba(37,99,235,0.15)] overflow-visible"
    >
        {/* Soft inner highlight */}
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(255,255,255,0.05)] to-transparent pointer-events-none rounded-[24px]" />
        <div className="relative z-10 w-full flex flex-col items-center justify-center">
            {children}
        </div>
    </motion.div>
);

export default function HeroSection() {
    const ctaContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = ctaContainerRef.current;
        if (!container) return;

        const handleWheel = (e: WheelEvent) => {
            window.dispatchEvent(new WheelEvent("wheel", e));
        };

        container.addEventListener("wheel", handleWheel, { passive: true });

        return () => {
            container.removeEventListener("wheel", handleWheel);
        };
    }, []);

    return (
        <section className="relative min-h-screen flex items-center justify-center w-full overflow-visible pt-[80px]">
            <VantaBackground />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/20 pointer-events-none -z-20" />

            <div ref={ctaContainerRef} className="w-full max-w-[1200px] mx-auto p-[24px] z-10 flex flex-col items-center">
                <HeroGlassPanel>
                    <HeroContent />
                </HeroGlassPanel>
                <StatsRow />
            </div>
        </section>
    );
}
