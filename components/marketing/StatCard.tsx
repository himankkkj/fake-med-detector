'use client';

import { motion } from 'framer-motion';

interface StatCardProps {
    value: string;
    label: string;
    index: number;
}

export default function StatCard({ value, label, index }: StatCardProps) {
    return (
        <motion.div
            onMouseEnter={() => window.dispatchEvent(new CustomEvent('lenis-stop'))}
            onMouseLeave={() => window.dispatchEvent(new CustomEvent('lenis-start'))}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -6, scale: 1.01 }}
            transition={{ duration: 0.4, ease: 'easeOut', delay: 0.7 + index * 0.08 }}
            /* flex-1 with min-w-0 lets each card shrink equally without wrapping */
            className="flex-1 min-w-0 text-center cursor-default"
            style={{
                padding: '14px 10px',
                borderRadius: '10px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.07)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                willChange: 'transform, opacity',
                transform: 'translateZ(0)',
                pointerEvents: 'auto',
                transition: 'transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease',
            }}
        >
            <p className="text-[18px] font-display font-bold text-white tracking-tight whitespace-nowrap">
                {value}
            </p>
            <p className="text-[11px] font-body text-[#94A3B8] mt-1 leading-tight whitespace-nowrap">
                {label}
            </p>
        </motion.div>
    );
}
