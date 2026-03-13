'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const sectionVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } }
};

/** Animated count from 0 → target on viewport enter */
function AnimatedScore() {
    const numRef = useRef<HTMLSpanElement>(null);
    const hasRun = useRef(false);

    useEffect(() => {
        const el = numRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting && !hasRun.current) {
                hasRun.current = true;
                const target = 98.5;
                const duration = 1500;
                const start = performance.now();
                const tick = (now: number) => {
                    const t = Math.min((now - start) / duration, 1);
                    const ease = 1 - Math.pow(1 - t, 3);
                    el.textContent = (ease * target).toFixed(1);
                    if (t < 1) requestAnimationFrame(tick);
                };
                requestAnimationFrame(tick);
            }
        }, { threshold: 0.5 });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <span className="text-3xl font-bold text-white tabular-nums">
            <span ref={numRef}>0.0</span>
            <span className="text-lg">%</span>
        </span>
    );
}

export default function ProductIntelligence() {
    return (
        <motion.section
            className="py-24 px-6 max-w-[1200px] mx-auto w-full"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={sectionVariants}
        >
            {/* Section Lighting */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] pointer-events-none -z-10"
                style={{ background: 'radial-gradient(circle at center, rgba(59,130,246,0.06) 0%, transparent 70%)' }} />

            <div className="mb-16 text-center max-w-2xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">Product Intelligence</h2>
                <p className="text-[#94A3B8] text-[16px] leading-relaxed">
                    Comprehensive data visualization and real-time logs for complete supply chain transparency.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* ── Confidence Score Widget (Part 4) ─────────────────────── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -4, scale: 1.01 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="col-span-1 p-6 rounded-2xl border border-[rgba(255,255,255,0.04)] flex flex-col relative group transition-transform transition-opacity duration-300 will-change-transform"
                    style={{
                        background: 'linear-gradient(180deg, rgba(13,18,30,0.95) 0%, rgba(5,8,15,0.95) 100%)',
                        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.2), 0 10px 15px -3px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)',
                        transition: 'box-shadow 0.25s ease, transform 0.25s ease',
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.05)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.2), 0 10px 15px -3px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)';
                    }}
                >
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    <h3 className="text-sm font-semibold text-[#94A3B8] mb-6">Average Confidence Score</h3>
                    <div className="flex-1 flex items-center justify-center relative">
                        {/* Hover glow behind the ring */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="w-36 h-36 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)' }} />
                        </div>
                        <svg viewBox="0 0 36 36" className="w-32 h-32 transform -rotate-90 relative z-10" aria-hidden="true">
                            {/* Track */}
                            <path
                                className="text-[#1F2937]"
                                strokeWidth="3"
                                stroke="currentColor"
                                fill="none"
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            />
                            {/* Animated progress ring */}
                            <motion.path
                                initial={{ strokeDasharray: '0, 100' }}
                                whileInView={{ strokeDasharray: '98.5, 100' }}
                                viewport={{ once: true }}
                                transition={{ duration: 1.5, ease: 'easeOut' as const, delay: 0.3 }}
                                strokeWidth="3"
                                strokeDasharray="98.5, 100"
                                strokeLinecap="round"
                                stroke="url(#blueGrad)"
                                fill="none"
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            />
                            <defs>
                                <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#3B82F6" />
                                    <stop offset="100%" stopColor="#06B6D4" />
                                </linearGradient>
                            </defs>
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
                            <AnimatedScore />
                        </div>
                    </div>
                </motion.div>

                {/* ── Scan Statistics Graph Widget ──────────────────────────── */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -4, scale: 1.01 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="col-span-1 lg:col-span-2 p-6 rounded-2xl border border-[rgba(255,255,255,0.04)] flex flex-col relative group will-change-transform"
                    style={{
                        background: 'linear-gradient(180deg, rgba(13,18,30,0.95) 0%, rgba(5,8,15,0.95) 100%)',
                        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.2), 0 10px 15px -3px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)',
                        transition: 'box-shadow 0.25s ease, transform 0.25s ease',
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.05)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.2), 0 10px 15px -3px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)';
                    }}
                >
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-sm font-semibold text-[#94A3B8]">Scan Volume (7 Days)</h3>
                        <div className="flex gap-2 items-center">
                            <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                            <span className="text-xs text-[#6B7280]">Authentic</span>
                            <span className="w-2 h-2 rounded-full bg-[#EF4444] ml-2" />
                            <span className="text-xs text-[#6B7280]">Counterfeit</span>
                        </div>
                    </div>

                    <div className="flex-1 flex items-end justify-between gap-2 pt-4 border-b border-[#1F2937]/50 pb-2">
                        {[60, 80, 40, 90, 75, 100, 85].map((height, i) => (
                            <div key={i} className="w-full max-w-[40px] flex flex-col justify-end gap-1">
                                <motion.div
                                    initial={{ scaleY: 0 }}
                                    whileInView={{ scaleY: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: 0.3 + (i * 0.05) }}
                                    className="w-full bg-[#EF4444] rounded-t-sm opacity-80 origin-bottom will-change-transform"
                                    style={{ height: `${height * 0.15}%` }}
                                />
                                <motion.div
                                    initial={{ scaleY: 0 }}
                                    whileInView={{ scaleY: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: 0.3 + (i * 0.05) }}
                                    className="w-full bg-[#10B981] rounded-t-sm opacity-80 origin-bottom will-change-transform"
                                    style={{ height: `${height * 0.85}%` }}
                                />
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-2 px-2 text-[10px] text-[#6B7280]">
                        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                    </div>
                </motion.div>

                {/* ── Verification Logs Table (Part 5: hover) ───────────────── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -4, scale: 1.01 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="col-span-1 lg:col-span-3 p-0 rounded-2xl border border-[rgba(255,255,255,0.04)] overflow-hidden relative group will-change-transform"
                    style={{
                        background: 'linear-gradient(180deg, rgba(13,18,30,0.95) 0%, rgba(5,8,15,0.95) 100%)',
                        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.2), 0 10px 15px -3px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)',
                        transition: 'box-shadow 0.25s ease, transform 0.25s ease',
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.05)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.2), 0 10px 15px -3px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)';
                    }}
                >
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    <div className="p-6 border-b border-[#1F2937]">
                        <h3 className="text-sm font-semibold text-[#94A3B8]">Real-time Verification Logs</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-[#0A0F1C]/50 text-[#6B7280] text-xs uppercase font-semibold">
                                <tr>
                                    <th className="px-6 py-3">Timestamp</th>
                                    <th className="px-6 py-3">Scan ID</th>
                                    <th className="px-6 py-3">Product Name</th>
                                    <th className="px-6 py-3">Result</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#1F2937] text-[#94A3B8]">
                                {[
                                    { time: 'Just now', id: 'MCK-8921-A', name: 'Amoxicillin 500mg', result: 'Authentic', status: 'success' },
                                    { time: '2 min ago', id: 'MCK-8920-B', name: 'Lisinopril 10mg', result: 'Authentic', status: 'success' },
                                    { time: '15 min ago', id: 'MCK-8919-C', name: 'Adderall 20mg', result: 'Counterfeit', status: 'danger' },
                                    { time: '42 min ago', id: 'MCK-8918-D', name: 'Atorvastatin 40mg', result: 'Authentic', status: 'success' },
                                ].map((log, i) => (
                                    <tr key={i} className="hover:bg-[#1F2937]/30 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">{log.time}</td>
                                        <td className="px-6 py-4 font-mono text-xs">{log.id}</td>
                                        <td className="px-6 py-4 text-white">{log.name}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2.5 py-1 rounded text-xs font-medium capitalize ${log.status === 'success'
                                                ? 'bg-[#10B981]/10 text-[#10B981]'
                                                : 'bg-[#EF4444]/10 text-[#EF4444]'
                                                }`}>
                                                {log.result}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>

            </div>
        </motion.section>
    );
}
