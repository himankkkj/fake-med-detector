export default function AmbientBackground() {
    return (
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none" style={{ zIndex: -1 }}>
            {/* Deep Radial Glows for Lighting Depth */}
            <div
                className="absolute inset-0"
                style={{
                    background: `
                        radial-gradient(circle at 20% 20%, rgba(0,120,255,0.12), transparent 40%),
                        radial-gradient(circle at 80% 80%, rgba(0,80,255,0.08), transparent 50%)
                    `
                }}
            />

            {/* Faint Architectural Grid Pattern */}
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
                    `,
                    backgroundSize: '40px 40px',
                }}
            />
        </div>
    );
}
