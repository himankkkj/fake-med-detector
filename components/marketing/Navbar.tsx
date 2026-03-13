'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const navLinks = [
    { label: 'Technology', href: '#technology' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Live Scan', href: '/scan' },
    { label: 'Hardware', href: '#hardware' },
];

export default function Navbar() {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const router = useRouter();

    return (
        <div className="fixed top-[24px] left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-[1100px]">
            {/* === OUTER PILL CONTAINER === */}
            <motion.nav
                initial={{ y: -60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.6, ease: 'easeOut' }}
                className="max-w-[1100px] mx-auto px-6 py-3 flex items-center justify-between rounded-full"
                style={{
                    background: 'rgba(10, 15, 30, 0.65)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.4), 0 0 20px rgba(6,182,212,0.08)',
                    willChange: 'transform',
                    backfaceVisibility: 'hidden',
                }}
            >
                {/* LEFT: Logo */}
                <Link href="/" aria-label="MedCheck Home" className="flex items-center gap-[10px] group shrink-0">
                    <div className="relative w-[32px] h-[32px] flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-active:scale-95">
                        <svg
                            width="32"
                            height="32"
                            viewBox="0 0 32 32"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                        >
                            <defs>
                                {/* Linear gradient for the shield shape */}
                                <linearGradient id="shieldGradient" x1="16" y1="9" x2="16" y2="30" gradientUnits="userSpaceOnUse">
                                    <stop offset="0%" stopColor="#06B6D4" />
                                    <stop offset="100%" stopColor="#2563EB" />
                                </linearGradient>
                            </defs>

                            {/* Background Capsule/Pill (Rotated) */}
                            {/* Uses #1D4ED8 and #3B82F6 to construct a 3D pill shape */}
                            <g transform="rotate(-35 16 16)">
                                <rect x="8" y="4" width="10" height="24" rx="5" fill="#1D4ED8" />
                                <rect x="8" y="4" width="6" height="24" rx="3" fill="#3B82F6" />
                            </g>

                            {/* Foreground Shield overlay with negative space border (stroke="#0A0F1C") */}
                            <path
                                d="M16 9 L24 11.5 V17.5 C24 23 16 29.5 16 29.5 C16 29.5 8 23 8 17.5 V11.5 Z"
                                fill="url(#shieldGradient)"
                                stroke="#0A0F1C"
                                strokeWidth="2.5"
                                strokeLinejoin="round"
                            />

                            {/* Cutout Checkmark (Uses background color #0A0F1C) */}
                            <path
                                d="M11 18 L14.5 21.5 L21 15"
                                stroke="#0A0F1C"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                fill="none"
                            />
                        </svg>
                    </div>
                    <span className="text-[18px] font-body font-semibold tracking-tight text-white transition-colors duration-200 group-hover:text-[#F8FAFC]">
                        MedCheck
                    </span>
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
                            onClick={(e) => {
                                if (link.label === 'Live Scan') {
                                    e.preventDefault();
                                    router.push('/scan');
                                }
                            }}
                            onMouseEnter={() => {
                                setHoveredIndex(index);
                                window.dispatchEvent(new CustomEvent('lenis-stop'));
                            }}
                            onMouseLeave={() => window.dispatchEvent(new CustomEvent('lenis-start'))}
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
                <button
                    onClick={() => router.push('/scan')}
                    aria-label="Start Scan Demo"
                    className="relative group rounded-full p-[2px] overflow-hidden transition-all duration-300 transform hover:-translate-y-[1px]"
                    onMouseEnter={() => window.dispatchEvent(new CustomEvent('lenis-stop'))}
                    onMouseLeave={() => window.dispatchEvent(new CustomEvent('lenis-start'))}
                >
                    {/* Static Border (visible when idle) */}
                    <div className="absolute inset-0 bg-[rgba(255,255,255,0.08)] opacity-100 group-hover:opacity-0 transition-opacity duration-300 rounded-full" />

                    {/* Glow Gradient Border (visible on hover) */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full blur-[2px]" />
                    <div className="absolute inset-[1px] bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />

                    {/* Button Body */}
                    <div className="relative flex items-center justify-center gap-[6px] px-5 py-[7px] bg-[#0A0F1C] backdrop-blur-md rounded-full transition-all duration-300 group-hover:bg-transparent group-hover:shadow-[0_0_12px_rgba(59,130,246,0.35)] z-10 w-full h-full">
                        <svg
                            className="w-[14px] h-[14px] text-[#3B82F6] transition-transform duration-300 group-hover:scale-110 group-hover:text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                            aria-hidden="true"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                        <span className="text-[13px] font-body font-semibold text-white tracking-wide transition-colors duration-200">Start Scan</span>
                    </div>
                </button>
            </motion.nav>
        </div>
    );
}
