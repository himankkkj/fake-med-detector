'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ResultPanelProps {
    isComplete: boolean;
    confidenceScore: number;
    prediction?: string;
    filename?: string;
}

function ResultPanel({ isComplete, confidenceScore, prediction, filename }: ResultPanelProps) {
    const [counter, setCounter] = useState(0);

    const isFake = prediction === 'fake' || prediction === 'counterfeit';
    const mainColor = isFake ? '#EF4444' : '#10B981';
    const shadowColor = isFake ? 'rgba(239, 68, 68, 0.4)' : 'rgba(16, 185, 129, 0.4)';

    const handleDownload = () => {
        if (!prediction || !filename) return;

        // Construct the URL with query parameters
        const confidenceValue = confidenceScore / 100;
        const url = `${process.env.NEXT_PUBLIC_API_URL}/api/generate-report?prediction=${prediction}&confidence=${confidenceValue}&filename=${filename}`;
        
        // Trigger download
        window.open(url, '_blank');
    };

    useEffect(() => {
        if (isComplete) {
            const duration = 1500; // 1.5s animation
            const start = 0;
            const end = confidenceScore;
            const startTime = performance.now();

            const updateCounter = (currentTime: number) => {
                const elapsed = currentTime - startTime;
                if (elapsed < duration) {
                    const progress = elapsed / duration;
                    const easeOutQuad = progress * (2 - progress);
                    setCounter(start + (end - start) * easeOutQuad);
                    requestAnimationFrame(updateCounter);
                } else {
                    setCounter(end);
                }
            };
            requestAnimationFrame(updateCounter);
        } else {
            setCounter(0);
        }
    }, [isComplete, confidenceScore]);

    return (
        <div className="rounded-2xl border border-white/5 bg-[#0A0F1C]/80 backdrop-blur-xl shadow-2xl relative overflow-hidden group flex-1 flex flex-col items-center justify-center p-8">
            <AnimatePresence>
                {isComplete && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{ background: `linear-gradient(to bottom right, ${mainColor}1a, transparent, ${isFake ? '#FF9999' : '#06B6D4'}1a)` }}
                        className="absolute inset-0"
                    />
                )}
            </AnimatePresence>

            <h2 className="text-white font-semibold mb-8 flex items-center gap-2 text-sm uppercase tracking-wider relative z-10">
                <motion.span
                    animate={isComplete ? { scale: [1, 1.5, 1], backgroundColor: mainColor } : { backgroundColor: '#94A3B8' }}
                    className="w-1 h-1 rounded-full"
                />
                Final Security Verdict
            </h2>

            <AnimatePresence mode="wait">
                {!isComplete ? (
                    <motion.div
                        key="idle"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="flex flex-col items-center text-center gap-6 relative z-10"
                    >
                        <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center bg-white/[0.02]">
                            <svg className="w-8 h-8 text-[#1F2937]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <div className="space-y-2">
                            <div className="text-3xl font-bold tracking-tighter text-white/20 uppercase font-mono bg-clip-text text-transparent bg-gradient-to-b from-white to-white/10">
                                [ System Idle ]
                            </div>
                            <p className="text-[#6B7280] text-sm max-w-[280px]">
                                Upload an image to trigger the AI-powered authenticity verification sequence.
                            </p>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="result"
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0, 0.71, 0.2, 1.01] }}
                        className="flex flex-col items-center text-center gap-8 relative z-10"
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.3, type: "spring", stiffness: 260, damping: 20 }}
                            style={{ borderColor: mainColor, backgroundColor: `${mainColor}33`, boxShadow: `0 0 50px ${shadowColor}` }}
                            className="w-20 h-20 rounded-full border-2 flex items-center justify-center relative"
                        >
                            <motion.div
                                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                                style={{ backgroundColor: mainColor }}
                                className="absolute inset-0 rounded-full"
                            />
                            {isFake ? (
                                <svg className="w-10 h-10 text-white relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                            ) : (
                                <svg className="w-10 h-10 text-white relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            )}
                        </motion.div>

                        <div className="space-y-3">
                            <div className="flex flex-col items-center gap-1 mb-4">
                                <span className="text-[#94A3B8] text-[10px] uppercase tracking-widest font-black">AI Packaging Analysis</span>
                                <motion.span 
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.6 }}
                                    className={`text-xl font-black uppercase font-mono ${isFake ? 'text-red-500' : 'text-emerald-500'}`}
                                >
                                    {isFake ? 'SUSPICIOUS' : 'REAL'}
                                </motion.span>
                            </div>

                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.8 }}
                                style={{ color: mainColor, filter: `drop-shadow(0 0 15px ${shadowColor})` }}
                                className="text-xl md:text-2xl font-black tracking-[0.2em] uppercase font-mono mb-2"
                            >
                                FINAL VERDICT
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, scale: 1.1 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 1, duration: 0.5 }}
                                className={`text-4xl md:text-5xl font-black tracking-tighter uppercase font-mono mb-6 ${isFake ? 'text-red-500' : 'text-emerald-500'}`}
                            >
                                {isFake ? 'POTENTIAL COUNTERFEIT' : 'AUTHENTIC MEDICINE'}
                            </motion.div>

                             <motion.div
                                 initial={{ opacity: 0 }}
                                 animate={{ opacity: 1 }}
                                 transition={{ delay: 1.2 }}
                                 className="flex flex-col items-center bg-white/[0.02] border border-white/5 py-3 px-8 rounded-xl backdrop-blur-sm"
                             >
                                 <span className="text-[#94A3B8] text-[10px] uppercase tracking-widest font-bold mb-1">AI Confidence</span>
                                 <span className="text-4xl font-mono font-bold text-white tabular-nums">
                                     {Math.round(counter)}%
                                 </span>
                             </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1.5 }}
                                className="pt-8"
                            >
                                <button
                                    onClick={handleDownload}
                                    style={{ backgroundColor: mainColor, boxShadow: `0 10px 30px ${shadowColor}` }}
                                    className="px-10 py-3 text-black rounded-full text-xs font-black uppercase tracking-wider transition-all active:scale-95 hover:brightness-110"
                                >
                                    {isFake ? 'Download Alert Report' : 'Generate Certificate'}
                                </button>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default React.memo(ResultPanel);
