'use client';

import StatCard from './StatCard';

const stats = [
    { value: '98%', label: 'Detection Accuracy' },
    { value: '3', label: 'Verification Layers' },
    { value: 'Real-time', label: 'AI Analysis' },
    { value: 'Pharma', label: 'Security System' },
];

export default function StatsRow() {
    return (
        /* Force single-row: overflow-x-auto + no-wrap so 4 cards never stack */
        <div
            className="w-full flex gap-3 overflow-x-auto pb-1"
            style={{ marginTop: '48px', scrollbarWidth: 'none' }}
        >
            {stats.map((stat, i) => (
                <StatCard key={stat.label} value={stat.value} label={stat.label} index={i} />
            ))}
        </div>
    );
}
