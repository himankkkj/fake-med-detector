'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const navLinks = [
    { label: 'Technology', href: '#technology' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Live Scan', href: '#live-scan' },
    { label: 'Hardware', href: '#hardware' },
];

export default function Navbar() {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <div className="fixed top-[24px] left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-[1100px]">
            {/* === OUTER PILL CONTAINER === */}
            <motion.nav
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="max-w-[1100px] mx-auto px-6 py-3 flex items-center justify-between rounded-full"
                style={{
                    background: 'rgba(10, 15, 30, 0.65)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.4), 0 0 20px rgba(6,182,212,0.08)',
                }}
            >
                {/* LEFT: Logo */}
                <Link href="/" className="flex items-center gap-2 group shrink-0">
                    <div className="w-[28px] h-[28px] bg-[#06B6D4] rounded-[8px] flex items-center justify-center shadow-[0_0_12px_rgba(6,182,212,0.4)] group-hover:shadow-[0_0_16px_rgba(6,182,212,0.6)] transition-shadow">
                        <svg className="text-[#020617] w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                    </div>
                    <span className="text-[16px] font-display font-bold tracking-tight text-white">MedCheck</span>
                </Link>

                {/* CENTER: Inner Navigation Pill */}
                <div
                    className="hidden md:flex items-center gap-1 px-2 py-[4px] rounded-full relative"
                    style={{
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                    }}
                    onMouseLeave={() => setHoveredIndex(null)}
                >
                    {navLinks.map((link, index) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className="relative px-4 py-[5px] text-[13px] font-body font-medium text-[#94A3B8] hover:text-white transition-colors duration-200 whitespace-nowrap z-10 rounded-full"
                            onMouseEnter={() => setHoveredIndex(index)}
                        >
                            {link.label}

                            {/* Sliding pill highlight */}
                            {hoveredIndex === index && (
                                <motion.div
                                    layoutId="nav-highlight"
                                    className="absolute inset-0 rounded-full -z-10"
                                    style={{
                                        background: 'rgba(255, 255, 255, 0.08)',
                                        boxShadow: '0 0 8px rgba(56, 189, 248, 0.06)',
                                    }}
                                    transition={{
                                        type: 'spring',
                                        stiffness: 400,
                                        damping: 30,
                                    }}
                                />
                            )}
                        </Link>
                    ))}
                </div>

                {/* RIGHT: CTA Button (outside the inner pill) */}
                <motion.button
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    className="shrink-0 px-5 py-[7px] text-[13px] font-body font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-full shadow-[0_0_12px_rgba(37,99,235,0.5)] transition-all"
                >
                    Start Scan
                </motion.button>
            </motion.nav>
        </div>
    );
}
