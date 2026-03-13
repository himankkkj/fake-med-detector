'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScanStage } from '@/app/scan/page';

interface VerificationStepsProps {
    stage: ScanStage;
    confidenceScore: number;
}

export default function VerificationSteps({ stage, confidenceScore }: VerificationStepsProps) {
    const getProgress = (stepStage: ScanStage) => {
        if (stage === 'complete') return 100;

        const stages: ScanStage[] = ['idle', 'analyzing_packaging', 'checking_hologram', 'reading_sensor', 'complete'];
        const currentIdx = stages.indexOf(stage);
        const stepIdx = stages.indexOf(stepStage);

        if (currentIdx > stepIdx) return 100;
        if (currentIdx === stepIdx) return 60; // Partial progress for active stage
        return 0;
    };

    const isDone = (stepStage: ScanStage) => {
        const stages: ScanStage[] = ['idle', 'analyzing_packaging', 'checking_hologram', 'reading_sensor', 'complete'];
        return stages.indexOf(stage) > stages.indexOf(stepStage) || stage === 'complete';
    };

    const isActive = (stepStage: ScanStage) => {
        return stage === stepStage;
    };

    return (
        <div className="rounded-2xl p-8 border border-white/5 bg-[#0A0F1C]/80 backdrop-blur-xl shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#3B82F6] opacity-[0.03] rounded-full blur-[60px]" />

            <div className="flex justify-between items-center mb-8">
                <h2 className="text-white font-semibold flex items-center gap-2 text-sm uppercase tracking-wider">
                    <span className="w-1 h-1 bg-white rounded-full" />
                    Verification Matrices
                </h2>
                <div className="flex gap-4">
                    <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                        <span className="text-[10px] text-[#94A3B8] font-bold uppercase tracking-widest">Pass</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col gap-3 group transition-colors hover:bg-white/[0.04]">
                    <div className="flex justify-between items-center">
                        <span className="text-[11px] text-[#94A3B8] uppercase font-bold tracking-widest leading-none">Packaging Pattern Match</span>
                        <div className="flex items-center gap-2">
                            {isActive('analyzing_packaging') && (
                                <motion.div
                                    animate={{ opacity: [1, 0.4, 1], scale: [1, 1.2, 1] }}
                                    transition={{ repeat: Infinity, duration: 2 }}
                                    className="w-2 h-2 rounded-full bg-[#3B82F6] shadow-[0_0_8px_rgba(59,130,246,0.6)]"
                                />
                            )}
                            <AnimatePresence>
                                {isDone('analyzing_packaging') && (
                                    <motion.span
                                        initial={{ opacity: 0, scale: 0.5 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="text-[10px] font-bold text-[#3B82F6] font-mono"
                                    >
                                        {Math.min(100, Math.max(0, Math.round(confidenceScore + 3)))}%
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                    <div className="h-2 w-full bg-[#1F2937] rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: isDone('analyzing_packaging') ? `${Math.min(100, Math.max(0, confidenceScore + 3))}%` : `${getProgress('analyzing_packaging')}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="h-full bg-[#3B82F6] relative shadow-[0_0_10px_rgba(59,130,246,0.4)]"
                        >
                            <div className="absolute top-0 right-0 h-full w-8 bg-gradient-to-r from-transparent to-white/20 animate-pulse" />
                        </motion.div>
                    </div>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col gap-3 group transition-colors hover:bg-white/[0.04]">
                    <div className="flex justify-between items-center">
                        <span className="text-[11px] text-[#94A3B8] uppercase font-bold tracking-widest leading-none">Print Consistency</span>
                        <div className="flex items-center gap-2">
                            {isActive('checking_hologram') && (
                                <motion.div
                                    animate={{ opacity: [1, 0.4, 1], scale: [1, 1.2, 1] }}
                                    transition={{ repeat: Infinity, duration: 2 }}
                                    className="w-2 h-2 rounded-full bg-[#06B6D4] shadow-[0_0_8px_rgba(6,182,212,0.6)]"
                                />
                            )}
                            <AnimatePresence>
                                {isDone('checking_hologram') && (
                                    <motion.span
                                        initial={{ opacity: 0, scale: 0.5 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="text-[10px] font-bold text-[#06B6D4] font-mono"
                                    >
                                        {Math.round(confidenceScore)}%
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                    <div className="h-2 w-full bg-[#1F2937] rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: isDone('checking_hologram') ? `${confidenceScore}%` : `${getProgress('checking_hologram')}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="h-full bg-[#06B6D4] relative shadow-[0_0_10px_rgba(6,182,212,0.4)]"
                        >
                            <div className="absolute top-0 right-0 h-full w-8 bg-gradient-to-r from-transparent to-white/20 animate-pulse" />
                        </motion.div>
                    </div>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col gap-3 md:col-span-2 group transition-colors hover:bg-white/[0.04]">
                    <div className="flex justify-between items-center">
                        <span className="text-[11px] text-[#94A3B8] uppercase font-bold tracking-widest leading-none">Label Structure Analysis</span>
                        <div className="flex items-center gap-4">
                            {isActive('reading_sensor') && (
                                <motion.div
                                    animate={{ opacity: [1, 0.4, 1], scale: [1, 1.2, 1] }}
                                    transition={{ repeat: Infinity, duration: 2 }}
                                    className="w-2 h-2 rounded-full bg-[#F59E0B] shadow-[0_0_8px_rgba(245,158,11,0.6)]"
                                />
                            )}
                            <motion.span
                                animate={isDone('reading_sensor') ? { scale: [1, 1.2, 1], color: '#F59E0B' } : {}}
                                className="text-xs font-mono text-[#F59E0B]/60"
                            >
                                {isDone('reading_sensor') ? `${Math.min(100, Math.max(0, Math.round(confidenceScore - 4)))}%` : 'AWAITING'}
                            </motion.span>
                        </div>
                    </div>
                    <div className="h-2 w-full bg-[#1F2937] rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: isDone('reading_sensor') ? `${Math.min(100, Math.max(0, confidenceScore - 4))}%` : `${getProgress('reading_sensor')}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="h-full bg-gradient-to-r from-[#F59E0B] to-[#FCD34D] shadow-[0_0_10px_rgba(245,158,11,0.3)]"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
