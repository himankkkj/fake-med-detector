'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface HeroGlassPanelProps {
    children: ReactNode;
}

export default function HeroGlassPanel({ children }: HeroGlassPanelProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut', delay: 0.1 }}
            className="w-full max-w-[900px] mx-auto relative"
            style={{
                padding: '48px',
                borderRadius: '24px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                boxShadow: '0 0 40px rgba(6, 182, 212, 0.15), 0 8px 24px rgba(0, 0, 0, 0.12)',
            }}
        >
            {children}
        </motion.div>
    );
}
