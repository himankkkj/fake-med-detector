'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
// @ts-expect-error Vanta does not have full TypeScript definitions
import NET from 'vanta/dist/vanta.net.min';

export default function VantaBackground() {
    const vantaRef = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(true);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const vantaEffect = useRef<any>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsVisible(entry.isIntersecting);
            },
            { threshold: 0 }
        );

        if (vantaRef.current) {
            observer.observe(vantaRef.current);
        }

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) {
            if (vantaEffect.current) {
                vantaEffect.current.destroy();
                vantaEffect.current = null;
            }
            return;
        }

        if (!vantaEffect.current && vantaRef.current) {
            vantaEffect.current = NET({
                el: vantaRef.current,
                THREE: THREE,
                mouseControls: true,
                touchControls: false,
                gyroControls: false,
                minHeight: 200,
                minWidth: 200,
                color: 0x1f6feb,
                backgroundColor: 0x0a0f1c,
                points: 14.0,
                maxDistance: 22.0,
                spacing: 18.0
            });

            // Prevent Vanta's canvas from blocking wheel/scroll events
            // while keeping mouse interaction for the neural network effect
            const canvas = vantaRef.current.querySelector('canvas');
            if (canvas) {
                // Override Vanta's internal wheel listener with a passive no-op
                canvas.addEventListener('wheel', (e: WheelEvent) => {
                    e.stopPropagation();
                }, { passive: true, capture: true });

                // Ensure the canvas never blocks pointer hit-testing for scroll
                canvas.style.pointerEvents = 'none';
            }

            // Re-enable pointer events on the container div so Vanta
            // can still track mousemove for the interactive net effect
            vantaRef.current.style.pointerEvents = 'auto';
        }

        return () => {
            if (vantaEffect.current) {
                vantaEffect.current.destroy();
                vantaEffect.current = null;
            }
        };
    }, [isVisible]);

    return <div ref={vantaRef} className="absolute inset-0 -z-10" style={{ pointerEvents: 'none' }}></div>;
}
