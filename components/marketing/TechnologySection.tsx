'use client';

import { motion } from 'framer-motion';

const features = [
    {
        title: 'AI Packaging Analysis',
        description: 'Computer vision models analyze blister packs, fonts, and print layouts to detect microscopic anomalies characteristic of counterfeits.',
        icon: (
            <svg className="w-6 h-6 text-[#3B82F6]" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
        ),
    },
    {
        title: 'Hologram Verification',
        description: 'Multi-angle light reflection analysis verifies the authenticity of security holograms, an area impossible to replicate accurately by counterfeiters.',
        icon: (
            <svg className="w-6 h-6 text-[#06B6D4]" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
        ),
    },
    {
        title: 'Sensor Validation',
        description: 'Hardware-level LDR arrays detect specific light transmission properties unique to authentic blister pack materials and pill compositions.',
        icon: (
            <svg className="w-6 h-6 text-[#10B981]" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
        ),
    }
];

const sectionVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.12, delayChildren: 0.15 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } }
};

export default function TechnologySection() {
    return (
        <motion.section
            id="technology"
            className="py-24 px-6 max-w-[1200px] mx-auto w-full"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={sectionVariants}
        >
            {/* Section Lighting */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] pointer-events-none -z-10"
                style={{ background: 'radial-gradient(circle at center, rgba(59,130,246,0.06) 0%, transparent 70%)' }} />

            <div className="mb-16 text-center max-w-2xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">Core Verification Engine</h2>
                <p className="text-[#94A3B8] text-[16px] leading-relaxed">
                    MedCheck utilizes a three-tier hardware and software stack to validate authenticity with 98%+ precision.
                </p>
            </div>

            <motion.div
                className="grid grid-cols-1 md:grid-cols-3 gap-6 will-change-transform"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                style={{ backfaceVisibility: 'hidden' }}
            >
                {features.map((feature) => (
                    <motion.div
                        key={feature.title}
                        variants={itemVariants}
                        whileHover={{ y: -4, scale: 1.01 }}
                        tabIndex={0}
                        aria-label={feature.title}
                        className="group relative p-8 rounded-2xl border border-[rgba(255,255,255,0.03)] hover:border-[rgba(255,255,255,0.06)] overflow-hidden"
                        style={{
                            background: 'linear-gradient(180deg, rgba(13,18,30,0.95) 0%, rgba(5,8,15,0.95) 100%)',
                            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.2), 0 10px 15px -3px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.04)',
                            transition: 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.3s',
                            willChange: 'transform',
                            backfaceVisibility: 'hidden',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.04)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.2), 0 10px 15px -3px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.04)';
                        }}
                    >
                        {/* Subtle Hover Glow */}
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                        <div className="w-12 h-12 rounded-xl bg-black/40 border border-[rgba(255,255,255,0.05)] shadow-inner flex items-center justify-center mb-6 relative group-hover:scale-110 transition-transform duration-300">
                            {feature.icon}
                        </div>

                        <h3 className="text-lg font-semibold text-white mb-3">{feature.title}</h3>
                        <p className="text-[#94A3B8] text-sm leading-relaxed">
                            {feature.description}
                        </p>
                    </motion.div>
                ))}
            </motion.div>
        </motion.section>
    );
}
