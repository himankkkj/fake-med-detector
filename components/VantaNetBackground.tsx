/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useEffect, useRef, useState } from "react"
import * as THREE from "three"

export default function VantaNetBackground() {
    const vantaRef = useRef<HTMLDivElement>(null)
    const [isVisible, setIsVisible] = useState(true);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const vantaEffect = useRef<any>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            setIsVisible(entry.isIntersecting);
        }, { threshold: 0 });

        if (vantaRef.current) {
            observer.observe(vantaRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const scrollTimeout = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        if (!isVisible) return;

        const handleScroll = () => {
            if (vantaEffect.current && typeof vantaEffect.current.setOptions === 'function') {
                if (!scrollTimeout.current) {
                    // Scrolling started: Reduce rendering complexity
                    vantaEffect.current.setOptions({
                        points: 8.0,
                        maxDistance: 16.0,
                        spacing: 20.0
                    });
                } else {
                    clearTimeout(scrollTimeout.current);
                }

                // Debounce: Restore quality 150ms after scroll stops
                scrollTimeout.current = setTimeout(() => {
                    if (vantaEffect.current && typeof vantaEffect.current.setOptions === 'function') {
                        vantaEffect.current.setOptions({
                            points: 14.0,
                            maxDistance: 22.0,
                            spacing: 18.0
                        });
                    }
                    scrollTimeout.current = null;
                }, 150);
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
            window.removeEventListener("scroll", handleScroll);
            if (scrollTimeout.current) {
                clearTimeout(scrollTimeout.current);
                scrollTimeout.current = null;
            }
        };
    }, [isVisible]);

    useEffect(() => {
        if (!isVisible) {
            if (vantaEffect.current) {
                vantaEffect.current.destroy();
                vantaEffect.current = null;
            }
            return;
        }

        const initVanta = async () => {
            // Ensure window.THREE is available globally for Vanta
            if (typeof window !== 'undefined') {
                (window as any).THREE = THREE;

                // Patch for modern Three.js: VertexColors was removed and replaced by boolean true
                // Vanta's internal shaders still check for THREE.VertexColors
                if ((window as any).THREE.VertexColors === undefined) {
                    (window as any).THREE.VertexColors = true;
                }

                // Dynamically import Vanta NET to ensure THREE is already on window
                // @ts-expect-error - Vanta does not provide type definitions
                const { default: NET } = await import("vanta/dist/vanta.net.min");

                if (!vantaEffect.current && vantaRef.current) {
                    vantaEffect.current = NET({
                        el: vantaRef.current,
                        THREE: THREE,
                        mouseControls: true,
                        touchControls: false,
                        gyroControls: false,
                        minHeight: 200.00,
                        minWidth: 200.00,
                        scale: 1.00,
                        scaleMobile: 0.80,
                        color: 0x1f6feb,
                        backgroundColor: 0x0a0f1c,
                        points: 14.00,
                        maxDistance: 22.00,
                        spacing: 18.00,
                        showDots: true
                    });

                    // Prevent Vanta's canvas from blocking wheel/scroll events
                    // while keeping mouse interaction for the neural network effect
                    const canvas = vantaRef.current.querySelector('canvas');
                    if (canvas) {
                        // Override Vanta's internal wheel listener with a passive no-op
                        // This lets the event bubble up to Lenis/window for scrolling
                        canvas.addEventListener('wheel', (e: WheelEvent) => {
                            e.stopPropagation();
                        }, { passive: true, capture: true });

                        // Ensure the canvas never blocks pointer hit-testing for scroll
                        canvas.style.pointerEvents = 'none';
                    }

                    // Re-enable pointer events on the container div so Vanta
                    // can still track mousemove for the interactive net effect
                    if (vantaRef.current) {
                        vantaRef.current.style.pointerEvents = 'auto';
                    }
                }
            }
        };

        initVanta();

        return () => {
            if (vantaEffect.current) {
                vantaEffect.current.destroy();
                vantaEffect.current = null;
            }
        };
    }, [isVisible]);

    return (
        <div
            ref={vantaRef}
            className="absolute inset-0 z-0 pointer-events-none"
            style={{ height: "100%", width: "100%" }}
        />
    )
}
