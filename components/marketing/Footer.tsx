import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="border-t border-[#1F2937] bg-[#0A0F1C] pt-24 pb-8 px-6">
            <div className="max-w-[1200px] mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16">

                {/* Brand Column */}
                <div className="col-span-2 lg:col-span-2">
                    <Link href="/" className="flex items-center gap-2 mb-4">
                        <div className="w-6 h-6 bg-[#06B6D4] rounded shrink-0 flex items-center justify-center">
                            <svg className="text-[#020617] w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                        </div>
                        <span className="text-lg font-display font-bold text-white tracking-tight">MedCheck</span>
                    </Link>
                    <p className="text-[#94A3B8] text-sm max-w-xs leading-relaxed">
                        The open-source standard for AI-powered counterfeit medicine detection. Secure supply chains globally.
                    </p>
                </div>

                {/* Links Columns */}
                <div>
                    <h4 className="text-white font-semibold mb-4 text-sm">Product</h4>
                    <ul className="space-y-3">
                        <li><Link href="#" className="text-[#6B7280] hover:text-white transition-colors text-sm">Overview</Link></li>
                        <li><Link href="#" className="text-[#6B7280] hover:text-white transition-colors text-sm">Hardware Unit</Link></li>
                        <li><Link href="#" className="text-[#6B7280] hover:text-white transition-colors text-sm">AI Models</Link></li>
                        <li><Link href="#" className="text-[#6B7280] hover:text-white transition-colors text-sm">Pricing</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-semibold mb-4 text-sm">Resources</h4>
                    <ul className="space-y-3">
                        <li><Link href="#" className="text-[#6B7280] hover:text-white transition-colors text-sm">Documentation</Link></li>
                        <li><Link href="#" className="text-[#6B7280] hover:text-white transition-colors text-sm">API Reference</Link></li>
                        <li><Link href="#" className="text-[#6B7280] hover:text-white transition-colors text-sm">Research Papers</Link></li>
                        <li><Link href="#" className="text-[#6B7280] hover:text-white transition-colors text-sm">Blog</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-semibold mb-4 text-sm">Company</h4>
                    <ul className="space-y-3">
                        <li><Link href="#" className="text-[#6B7280] hover:text-white transition-colors text-sm">About</Link></li>
                        <li><Link href="#" className="text-[#6B7280] hover:text-white transition-colors text-sm">GitHub</Link></li>
                        <li><Link href="#" className="text-[#6B7280] hover:text-white transition-colors text-sm">Contact</Link></li>
                        <li><Link href="#" className="text-[#6B7280] hover:text-white transition-colors text-sm">Legal</Link></li>
                    </ul>
                </div>

            </div>

            <div className="max-w-[1200px] mx-auto pt-8 border-t border-[#1F2937] flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="text-[#6B7280] text-sm flex items-center gap-2">
                    <span>&copy; {new Date().getFullYear()} MedCheck Inc.</span>
                </p>
                <div className="flex gap-4">
                    <div className="w-2 h-2 rounded-full bg-[#10B981] my-auto animate-pulse" />
                    <span className="text-[#6B7280] text-sm">All systems operational</span>
                </div>
            </div>
        </footer>
    );
}
