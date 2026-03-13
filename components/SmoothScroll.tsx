"use client";

import { useEffect, ReactNode } from 'react';
import Lenis from 'lenis';

export default function SmoothScroll({ children }: { children: ReactNode }) {
    useEffect(() => {
        // Initialize Lenis with the optimized configuration
        const lenis = new Lenis({
            duration: 1.1,
            smoothWheel: true,
            wheelMultiplier: 0.9,
            touchMultiplier: 1.5,
            syncTouch: false, // Disabled to resolve scroll issues
            syncPointer: false, // Disabled to resolve scroll issues
        });

        const handleStop = () => lenis.stop();
        const handleStart = () => lenis.start();
        window.addEventListener('lenis-stop', handleStop);
        window.addEventListener('lenis-start', handleStart);

        // Use requestAnimationFrame to continuously update the scroll position
        let rafId: number;
        function raf(time: number) {
            lenis.raf(time);
            rafId = requestAnimationFrame(raf);
        }

        rafId = requestAnimationFrame(raf);

        // Cleanup on unmount
        return () => {
            window.removeEventListener('lenis-stop', handleStop);
            window.removeEventListener('lenis-start', handleStart);
            cancelAnimationFrame(rafId);
            lenis.destroy();
        };
    }, []);

    return <>{children}</>;
}
