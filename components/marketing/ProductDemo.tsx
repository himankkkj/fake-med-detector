'use client';

import { motion } from 'framer-motion';

const sectionVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

export default function ProductDemo() {
    return (
        <motion.section
            className="relative w-full py-24 pb-32 flex justify-center px-6 overflow-hidden"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={sectionVariants}
        >
            {/* Subtle Structural Backlight */}
            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full pointer-events-none opacity-[0.03]"
                style={{
                    background: 'radial-gradient(ellipse, rgba(255,255,255,0.8) 0%, transparent 60%)',
                    filter: 'blur(100px)',
                }}
            />

            {/* Main Dashboard Panel */}
            <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.7, ease: 'easeOut' as const }}
                className="relative w-full max-w-[1100px] aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden shadow-2xl will-change-transform"
                style={{
                    background: 'linear-gradient(180deg, rgba(13,18,30,0.95) 0%, rgba(5,8,15,0.95) 100%)',
                    border: '1px solid rgba(255,255,255,0.04)',
                    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.4), 0 20px 30px -5px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)',
                    backfaceVisibility: 'hidden',
                }}
            >
                {/* Dashboard Header Bar */}
                <div className="h-12 w-full border-b border-[rgba(255,255,255,0.06)] flex items-center px-6 gap-4 bg-[rgba(0,0,0,0.2)]">
                    <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-[#374151]" />
                        <div className="w-3 h-3 rounded-full bg-[#374151]" />
                        <div className="w-3 h-3 rounded-full bg-[#374151]" />
                    </div>
                    <div className="h-6 w-full max-w-[300px] mx-auto bg-[#1F2937]/50 rounded-md flex items-center justify-center px-4 border border-[rgba(255,255,255,0.02)]">
                        <span className="text-[11px] font-body text-[#6B7280] tracking-wide">medcheck-ai-console.internal</span>
                    </div>
                </div>

                {/* Dashboard Grid Layout */}
                <div className="p-6 h-[calc(100%-48px)] grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* Left Panel: Camera/Analysis Preview */}
                    <div className="col-span-1 md:col-span-2 rounded-xl border border-[rgba(255,255,255,0.04)] bg-black/20 relative overflow-hidden flex flex-col shadow-inner">
                        <div className="p-4 border-b border-[rgba(255,255,255,0.04)] flex justify-between items-center bg-white/[0.02]">
                            <span className="text-sm font-semibold text-white/90">Live Packaging Analysis</span>
                            <span className="px-2 py-1 rounded bg-[#10B981]/10 text-[#10B981] text-[10px] font-bold uppercase tracking-wider border border-[#10B981]/20">Processing</span>
                        </div>
                        <div className="flex-1 relative p-8 flex items-center justify-center group">
                            {/* Mock Box/Product */}
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                className="w-48 h-32 rounded-lg border border-[rgba(255,255,255,0.1)] bg-[#111827] flex items-center justify-center relative shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                            >
                                <span className="text-[#374151] font-bold text-xl">RX-72B</span>
                                {/* Scanning Laser Line */}
                                <motion.div
                                    initial={{ y: 0 }}
                                    animate={{ y: 128 }}
                                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                                    className="absolute top-0 left-0 w-full h-[1px] bg-[#06B6D4] opacity-50 shadow-[0_0_12px_#06B6D4] z-10 will-change-transform"
                                />
                            </motion.div>

                            {/* Bounding Boxes / Overlays */}
                            <div className="absolute top-1/4 left-1/4 w-12 h-12 border border-[#3B82F6] opacity-30 before:content-[''] before:absolute before:-top-1 before:-left-1 before:w-2 before:h-2 before:bg-[#3B82F6]" />
                            <div className="absolute bottom-1/3 right-1/4 w-16 h-16 border border-[#10B981] opacity-30 before:content-[''] before:absolute before:-top-1 before:-left-1 before:w-2 before:h-2 before:bg-[#10B981]" />
                        </div>
                    </div>

                    {/* Right Panel: Data Stream & Verdict */}
                    <div className="flex flex-col gap-6">

                        {/* Hologram Status */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            whileHover={{ y: -2 }}
                            className="flex-1 rounded-xl border border-[rgba(255,255,255,0.04)] bg-white/[0.01] p-4 shadow-sm"
                        >
                            <h3 className="text-xs font-semibold text-[#94A3B8] uppercase tracking-wider mb-3">Hologram Verification</h3>
                            <div className="w-full h-16 rounded border border-[rgba(255,255,255,0.03)] bg-black/40 flex items-center px-4 overflow-hidden relative shadow-inner">
                                <div className="w-8 h-8 rounded-full border border-[rgba(255,255,255,0.1)] flex items-center justify-center relative">
                                    <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-500/10 to-cyan-500/10 animate-spin" style={{ animationDuration: '3s' }} />
                                </div>
                                <div className="ml-3 flex flex-col gap-1.5">
                                    <div className="w-24 h-2 rounded bg-white/10" />
                                    <div className="w-16 h-2 rounded bg-white/5" />
                                </div>
                            </div>
                        </motion.div>

                        {/* Verdict Result */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.6 }}
                            whileHover={{ y: -2 }}
                            className="h-32 rounded-xl border border-[#10B981]/20 bg-[#10B981]/[0.02] p-5 relative overflow-hidden flex flex-col justify-center shadow-sm"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#10B981] opacity-[0.03] rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                            <p className="text-xs font-semibold text-[#10B981] uppercase tracking-wider mb-1">Final Verdict</p>
                            <p className="text-2xl font-display font-bold text-white drop-shadow-md">Authentic</p>
                            <div className="mt-3 flex items-center gap-2">
                                <span className="text-[11px] text-[#94A3B8]">Confidence Score:</span>
                                <span className="text-[11px] font-mono text-white bg-black/40 border border-white/5 px-1.5 py-0.5 rounded shadow-inner">99.8%</span>
                            </div>
                        </motion.div>

                    </div>
                </div>
            </motion.div>
        </motion.section>
    );
}
