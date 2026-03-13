'use client';

import { motion } from 'framer-motion';

const sectionVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

export default function LiveScanSection() {
    return (
        <motion.section
            id="how-it-works"
            className="py-24 px-6 max-w-[1200px] mx-auto w-full border-t border-[#1F2937]/50 mt-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={sectionVariants}
        >
            {/* Section Lighting */}
            <div className="absolute top-24 left-0 w-full h-[500px] pointer-events-none -z-10"
                style={{ background: 'radial-gradient(circle at 20% center, rgba(6,182,212,0.05) 0%, transparent 60%)' }} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                {/* Left Side: Text */}
                <div>
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">Frictionless Workflow</h2>
                    <p className="text-[#94A3B8] text-[16px] leading-relaxed mb-8">
                        Designed for high-throughput pharmacy and supply chain environments.
                        Insert the blister pack, initiate the scan, and receive a definitive verdict in under 3 seconds.
                    </p>

                    <div className="space-y-6 lg:max-w-md">
                        {[
                            { num: '01', title: 'Insert Medicine', text: 'Place blister pack into the MedCheck hardware unit.' },
                            { num: '02', title: 'Automated Processing', text: 'AI models & LDR sensors capture and analyze the item simultaneously.' },
                            { num: '03', title: 'Actionable Verdict', text: 'Instant Authentic or Fake result logs securely to the database.' },
                        ].map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.6, ease: "easeOut", delay: i * 0.1 }}
                                className="flex gap-4"
                            >
                                <div className="text-[#3B82F6] font-mono text-sm mt-1">{step.num}</div>
                                <div>
                                    <h4 className="text-white font-semibold text-sm mb-1">{step.title}</h4>
                                    <p className="text-[#6B7280] text-sm">{step.text}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Right Side: UI Mockup */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="relative will-change-transform"
                >
                    {/* Glass Card Mock */}
                    <div
                        className="w-full max-w-md mx-auto aspect-[4/5] rounded-3xl p-8 relative overflow-hidden flex flex-col pt-12"
                        style={{
                            background: 'linear-gradient(180deg, rgba(13,18,30,0.95) 0%, rgba(5,8,15,0.95) 100%)',
                            border: '1px solid rgba(255,255,255,0.04)',
                            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.4), 0 20px 30px -5px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)',
                        }}
                    >

                        {/* Fake UI Header */}
                        <div className="mb-8 border-b border-[rgba(255,255,255,0.05)] pb-4">
                            <h3 className="text-white font-semibold">Active Scan</h3>
                            <p className="text-[#6B7280] text-xs">Device: Terminal A4 • Processing...</p>
                        </div>

                        <div className="space-y-4 mb-auto">
                            {[1, 2].map((i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: 0.5 + (i * 0.1) }}
                                    className="flex gap-4 items-center"
                                >
                                    <div className="w-8 h-8 rounded bg-[#1F2937] flex-shrink-0 animate-pulse" style={{ animationDelay: `${i * 150}ms` }} />
                                    <div className="flex-1 space-y-2">
                                        <div className={`h-2 rounded bg-[#1F2937] animate-pulse ${i === 1 ? 'w-full' : 'w-11/12'}`} style={{ animationDelay: `${i * 150}ms` }} />
                                        <div className={`h-2 rounded bg-[#1F2937] animate-pulse ${i === 1 ? 'w-2/3' : 'w-1/2'}`} style={{ animationDelay: `${i * 150}ms` }} />
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Fake Button */}
                        <motion.button
                            whileHover={{ y: -2, backgroundColor: 'rgba(31, 41, 55, 0.8)' }}
                            className="w-full py-3 rounded-lg bg-[#1F2937]/50 border border-[rgba(255,255,255,0.05)] shadow-inner flex justify-center items-center mt-8 cursor-pointer transition-colors"
                        >
                            <span className="text-[#94A3B8] text-sm font-medium">Cancel Scan</span>
                        </motion.button>

                        {/* Top accent line */}
                        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent opacity-30 shadow-[0_0_10px_#3B82F6]" />
                    </div>
                </motion.div>

            </div>
        </motion.section>
    );
}
