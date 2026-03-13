'use client';

import React, { useState, useCallback } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import UploadPanel from '@/components/scan/UploadPanel';
import ScanProgress from '@/components/scan/ScanProgress';
import VerificationSteps from '@/components/scan/VerificationSteps';
import ResultPanel from '@/components/scan/ResultPanel';

export type ScanStage = 'idle' | 'analyzing_packaging' | 'checking_hologram' | 'reading_sensor' | 'complete' | 'error';

export interface ScanResultData {
    sensorValue: number;
    confidenceScore: number;
    prediction?: string;
    filename?: string;
}

export default function ScanPage() {
    const [stage, setStage] = useState<ScanStage>('idle');
    const [scanData, setScanData] = useState<ScanResultData>({ sensorValue: 0, confidenceScore: 0 });
    const [error, setError] = useState<string | null>(null);

    const startScan = useCallback(async (file: File) => {
        if (stage !== 'idle' && stage !== 'complete' && stage !== 'error') return;

        setError(null);
        setStage('analyzing_packaging');

        try {
            const formData = new FormData();
            formData.append('image', file);

            // POST to backend API
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/verify-medicine`, {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.error || 'Verification failed. Server connection error.');
            }

            const result = await response.json();

            // Store results in state
            // result.confidence is a float (e.g. 0.64), convert to percentage
            setScanData({
                sensorValue: Math.floor(Math.random() * (780 - 700 + 1)) + 700,
                confidenceScore: result.confidence * 100,
                prediction: result.prediction,
                filename: result.metadata?.filename
            });

            // Sequential UI timing for better UX/Immersive experience
            setTimeout(() => {
                setStage('checking_hologram');
                setTimeout(() => {
                    setStage('reading_sensor');
                    setTimeout(() => {
                        setStage('complete');
                    }, 1000);
                }, 1200);
            }, 1800);

        } catch (err: unknown) {
            const error = err as Error;
            console.error('Scan Error:', error);
            setError('Scan failed. Please try again.');
            setStage('error');
        }
    }, [stage]);

    return (
        <main className="min-h-screen bg-[#020617] text-white flex flex-col items-center p-6 md:p-12 relative font-body overflow-y-auto">
            {/* Background Ambient Glows */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
                <div
                    className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full opacity-20"
                    style={{ background: 'radial-gradient(circle, #3B82F6 0%, transparent 70%)', filter: 'blur(120px)' }}
                />
                <div
                    className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full opacity-10"
                    style={{ background: 'radial-gradient(circle, #06B6D4 0%, transparent 70%)', filter: 'blur(150px)' }}
                />
            </div>

            {/* Header / Nav Back */}
            <div className="w-full max-w-[1200px] flex justify-between items-center mb-12 z-10">
                <Link href="/" className="flex items-center gap-2 group text-[#94A3B8] hover:text-white transition-colors">
                    <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    <span className="text-sm font-medium">Back to Terminal</span>
                </Link>
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-bold text-[#06B6D4] bg-[#06B6D4]/10 px-3 py-1 rounded-full border border-[#06B6D4]/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4] animate-pulse" />
                    System Active
                </div>
            </div>

            {/* Error Banner */}
            <AnimatePresence>
                {stage === 'error' && (
                    <motion.div
                        initial={{ height: 0, opacity: 0, marginTop: 0 }}
                        animate={{ height: 'auto', opacity: 1, marginTop: 24 }}
                        exit={{ height: 0, opacity: 0, marginTop: 0 }}
                        className="w-full max-w-[1200px] bg-red-500/10 border border-red-500/20 rounded-2xl p-4 flex items-center gap-4 text-red-400 overflow-hidden z-10"
                    >
                        <svg className="w-6 h-6 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <div className="flex-1">
                            <div className="text-[10px] font-black uppercase tracking-widest mb-0.5">Scan Telemetry Error</div>
                            <div className="text-sm font-medium">{error}</div>
                        </div>
                        <button
                            onClick={() => setStage('idle')}
                            className="px-4 py-1.5 bg-red-500 text-white text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-red-600 transition-colors shadow-[0_5px_15px_rgba(239, 68, 68,0.3)]"
                        >
                            Dismiss
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main Content Grid */}
            <div className="w-full max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 gap-8 z-10 mt-8">

                {/* Left Column - Controls & Logs */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                    <UploadPanel onStartScan={startScan} isScanning={stage !== 'idle' && stage !== 'complete' && stage !== 'error'} />
                    <ScanProgress stage={stage} />
                </div>

                <div className="lg:col-span-7 flex flex-col gap-6">
                    <VerificationSteps stage={stage} confidenceScore={scanData.confidenceScore} />
                    <ResultPanel
                        isComplete={stage === 'complete'}
                        confidenceScore={scanData.confidenceScore}
                        prediction={scanData.prediction}
                        filename={scanData.filename}
                    />
                </div>
            </div>
        </main>
    );
}
