'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // 1600ms duration for the loader to feel like a premium intentional initialization
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1600);

        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    key="loader"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: 'easeInOut' }}
                    className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-[#0A0F1C]"
                >
                    {/* Subtle grid background to match the technical AI theme */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

                    <div className="relative flex flex-col items-center">
                        {/* Logo Wrapper */}
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="relative flex items-center justify-center w-20 h-20 mb-6"
                        >
                            {/* Spinning/Pulsing Outer Ring */}
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 rounded-full border border-[#06B6D4]/30 border-t-[#06B6D4]"
                            />

                            {/* Inner Pulsing Shield/Medical Icon */}
                            <motion.div
                                animate={{ scale: [1, 1.05, 1], opacity: [0.7, 1, 0.7] }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                                className="relative z-10 flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-tr from-[#2563EB] to-[#06B6D4] shadow-[0_0_20px_rgba(6,182,212,0.4)]"
                            >
                                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            </motion.div>

                            {/* Scanning Laser Effect over the logo */}
                            <motion.div
                                animate={{ top: ['0%', '100%', '0%'] }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                                className="absolute left-0 right-0 h-[2px] bg-[#06B6D4] shadow-[0_0_8px_#06B6D4] z-20 opacity-70 rounded-full"
                            />
                        </motion.div>

                        {/* Loading Text */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.4 }}
                            className="relative z-50 flex flex-col items-center gap-2"
                            role="status"
                            aria-live="polite"
                        >
                            <h2 className="text-xl font-display font-bold text-white tracking-wide">
                                MedCheck
                            </h2>
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-mono text-[#06B6D4] uppercase tracking-widest bg-[#06B6D4]/10 px-3 py-1 rounded-md border border-[#06B6D4]/20">
                                    Initializing AI Verification
                                </span>
                                <motion.span
                                    animate={{ opacity: [0, 1, 0] }}
                                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                    className="font-mono text-[#06B6D4]"
                                >
                                    ...
                                </motion.span>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
