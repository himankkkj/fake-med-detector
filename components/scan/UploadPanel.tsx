'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface UploadPanelProps {
    onStartScan: (file: File) => void;
    isScanning: boolean;
}

export default function UploadPanel({ onStartScan, isScanning }: UploadPanelProps) {
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            onStartScan(file);
        }
    };

    return (
        <div className="rounded-2xl p-6 border border-white/5 bg-[#0A0F1C]/80 backdrop-blur-xl shadow-2xl relative overflow-hidden group">
            <input
                type="file"
                className="hidden"
                ref={fileInputRef}
                accept=".jpg,.jpeg,.png"
                onChange={handleFileChange}
            />

            {/* Top accent line */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.3 }}
                className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent"
            />

            <h2 className="text-white font-semibold mb-4 flex items-center gap-2 text-sm uppercase tracking-wider relative z-10">
                <span className="w-1 h-1 bg-[#3B82F6] rounded-full" />
                Upload Medicine Image
            </h2>

            <div
                className={`aspect-video rounded-xl border-2 border-dashed ${isScanning ? 'border-transparent' : 'border-[#1F2937] hover:border-[#3B82F6]/50'} transition-all duration-500 flex flex-col items-center justify-center gap-4 group bg-black/20 relative cursor-pointer overflow-hidden`}
                onClick={() => !isScanning && fileInputRef.current?.click()}
            >
                {/* Holographic Scanning Line */}
                <AnimatePresence>
                    {isScanning && (
                        <motion.div
                            initial={{ top: '-10%' }}
                            animate={{ top: '110%' }}
                            exit={{ opacity: 0 }}
                            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                            className="absolute left-0 w-full h-1/4 bg-gradient-to-b from-transparent via-[#3B82F6]/20 to-transparent pointer-events-none z-20"
                        >
                            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-[#3B82F6] shadow-[0_0_15px_rgba(59,130,246,0.8)]" />
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Background Glow during scan */}
                <motion.div
                    animate={isScanning ? { opacity: [0.05, 0.15, 0.05] } : { opacity: 0 }}
                    transition={{ repeat: Infinity, duration: 3 }}
                    className="absolute inset-0 bg-[#3B82F6]/10 pointer-events-none"
                />

                <motion.div
                    animate={isScanning ? { scale: [1, 1.1, 1], opacity: [0.8, 1, 0.8] } : {}}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className={`w-12 h-12 rounded-full ${isScanning ? 'bg-[#3B82F6]/20 border border-[#3B82F6]/40' : 'bg-[#1F2937] group-hover:bg-[#3B82F6]/20'} flex items-center justify-center transition-colors relative z-10`}
                >
                    <svg className={`w-6 h-6 ${isScanning ? 'text-[#3B82F6]' : 'text-[#94A3B8] group-hover:text-[#3B82F6]'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                    </svg>
                </motion.div>

                <div className="flex flex-col items-center gap-1 relative z-10">
                    <button
                        disabled={isScanning}
                        className={`px-6 py-2.5 ${isScanning ? 'bg-transparent text-[#3B82F6] border border-[#3B82F6]/30 cursor-wait' : 'bg-[#3B82F6] hover:bg-[#2563EB] cursor-pointer'} text-white text-sm font-bold rounded-lg transition-all shadow-[0_0_15px_rgba(59,130,246,0.3)] min-w-[140px]`}
                    >
                        {isScanning ? (
                            <motion.span
                                animate={{ opacity: [1, 0.5, 1] }}
                                transition={{ repeat: Infinity, duration: 1.5 }}
                            >
                                Scanning...
                            </motion.span>
                        ) : 'Upload Image'}
                    </button>
                    <p className="text-[#6B7280] text-[10px] mt-1 font-medium tracking-wide">Supported formats: JPG, PNG • Max 5MB</p>
                </div>
            </div>
        </div>
    );
}
