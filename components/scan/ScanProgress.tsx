'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScanStage } from '@/app/scan/page';

interface ScanProgressProps {
    stage: ScanStage;
}

interface Log {
    id: string;
    time: string;
    tag: string;
    msg: string;
    color: string;
    pulse?: boolean;
}

export default function ScanProgress({ stage }: ScanProgressProps) {
    const getLogs = () => {
        const logs: Log[] = [
            { id: '1', time: '12:45:01', tag: 'SYSTEM', msg: 'MedCheck Engine initialized successfully.', color: '#10B981' },
        ];

        if (stage === 'idle') {
            logs.push({ id: '2', time: '12:45:04', tag: 'AUTO', msg: 'Awaiting image upload input...', color: '#3B82F6', pulse: true });
        } else {
            logs.push({ id: '3', time: '12:46:22', tag: 'SCAN', msg: 'Image received. Starting AI pipeline.', color: '#06B6D4' });

            if (stage === 'analyzing_packaging' || stage === 'checking_hologram' || stage === 'reading_sensor' || stage === 'complete') {
                logs.push({ id: '4', time: '12:46:23', tag: 'AI', msg: 'Analyzing packaging structure...', color: '#3B82F6', pulse: stage === 'analyzing_packaging' });
            }
            if (stage === 'checking_hologram' || stage === 'reading_sensor' || stage === 'complete') {
                logs.push({ id: '5', time: '12:46:25', tag: 'AI', msg: 'Comparing hologram security patterns...', color: '#06B6D4', pulse: stage === 'checking_hologram' });
            }
            if (stage === 'reading_sensor' || stage === 'complete') {
                logs.push({ id: '6', time: '12:46:27', tag: 'SENSOR', msg: 'Hardware module not connected — running AI-only verification', color: '#F59E0B', pulse: stage === 'reading_sensor' });
            }
            if (stage === 'complete') {
                logs.push({ id: '7', time: '12:46:28', tag: 'SYSTEM', msg: 'Scan complete. Generating final verdict score.', color: '#10B981', pulse: false });
                logs.push({ id: '8', time: '12:46:29', tag: 'AI', msg: 'Authenticity probability calculated from packaging patterns', color: '#3B82F6' });
                logs.push({ id: '9', time: '12:46:30', tag: 'INFO', msg: 'Result based on AI visual analysis of packaging and security markers', color: '#94A3B8' });
                logs.push({ id: '10', time: '12:46:31', tag: 'INFO', msg: 'Final verification should be confirmed through manufacturer authentication systems', color: '#94A3B8' });
            }
        }

        return logs;
    };

    const currentLogs = getLogs();

    return (
        <div className="rounded-2xl p-6 border border-white/5 bg-[#0A0F1C]/80 backdrop-blur-xl shadow-2xl flex-1 min-h-[260px] flex flex-col relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#06B6D4] to-transparent opacity-30" />

            <div className="flex justify-between items-center mb-4">
                <h2 className="text-white font-semibold flex items-center gap-2 text-sm uppercase tracking-wider">
                    <span className="w-1 h-1 bg-[#06B6D4] rounded-full" />
                    Live Process Logs
                </h2>
                <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#06B6D4] animate-pulse" />
                    <span className="text-[10px] text-[#06B6D4] font-bold uppercase tracking-widest">Live Stream</span>
                </div>
            </div>

            <div className="flex-1 bg-black/40 rounded-xl p-4 font-mono text-[11px] text-[#94A3B8] overflow-y-auto space-y-2 border border-white/5 shadow-inner">
                <AnimatePresence mode="popLayout">
                    {currentLogs.map((log) => (
                        <motion.div
                            key={log.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                            className="flex gap-3 relative group"
                        >
                            <span className="text-[#6B7280] min-w-[55px]">{log.time}</span>
                            <span style={{ color: log.color }} className="font-bold min-w-[65px]">[{log.tag}]</span>
                            <span className="text-white/90">
                                {log.msg}
                                {log.pulse && (
                                    <motion.span
                                        animate={{ opacity: [0, 1, 0] }}
                                        transition={{ repeat: Infinity, duration: 0.8 }}
                                        className="inline-block ml-1 w-2 h-4 bg-[#06B6D4] align-middle"
                                    />
                                )}
                            </span>
                        </motion.div>
                    ))}
                </AnimatePresence>
                <div className="pt-2 opacity-20 animate-pulse text-[9px] uppercase tracking-widest">
                    --- system data feed active ---
                </div>
            </div>
        </div>
    );
}
