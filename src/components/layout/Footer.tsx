/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description Premium Footer Component with Anti-Overlap Protection & Champagne Gold Aesthetic
 * @created 2026-01-19
 * @updated 2026-08-14
 * 🌐 ceo.nexuspartners.xyz
 * 📧 daoudaabassichristian@gmail.com
 */

'use client';

import Link from 'next/link';
import { Instagram, Facebook, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { motion } from 'framer-motion';

export default function Footer() {
    const currentYear = new Date().getFullYear();
    const { t } = useLanguage();

    const footerLinks = [
        { name: t.nav.home, href: '/' },
        { name: t.nav.shop, href: '/boutique' },
        { name: t.nav.design, href: '/design' },
        { name: t.nav.contact, href: '/contact' },
    ];

    const socialLinks = [
        { name: 'Instagram', icon: <Instagram size={18} />, href: '#' },
        { name: 'Facebook', icon: <Facebook size={18} />, href: '#' },
    ];

    return (
        <footer className="relative bg-[#070709] text-white border-t border-[#D4AF37]/20 pt-20 md:pt-28 pb-12 overflow-hidden select-none">
            {/* Massive Background Watermark */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none select-none w-full opacity-[0.03]">
                <h2 className="font-luxury text-[20vw] font-bold leading-none text-white tracking-tighter whitespace-nowrap text-center">
                    PAROLE D&apos;AÎNÉ
                </h2>
            </div>

            <div className="container mx-auto relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 mb-16 md:mb-24">
                    
                    {/* Column 1: Brand Info */}
                    <div className="space-y-4 col-span-1 md:col-span-1">
                        <Link href="/" className="inline-block">
                            <span className="font-luxury text-2xl font-bold tracking-tight text-white uppercase">
                                Parole d&apos;Aîné<span className="text-[#D4AF37]">.</span>
                            </span>
                        </Link>
                        <p className="text-xs text-[#A39E93] leading-relaxed font-sans-clean max-w-xs">
                            {t.footer.aboutDescription}
                        </p>
                        <span className="text-[10px] font-mono text-[#D4AF37] tracking-widest uppercase block pt-2">
                            Abomey-Calavi • Bénin
                        </span>
                    </div>

                    {/* Column 2: Navigation Links */}
                    <div className="space-y-4 col-span-1">
                        <h4 className="text-[10px] font-bold font-mono uppercase tracking-[0.35em] text-[#D4AF37]">
                            NAVIGATION
                        </h4>
                        <ul className="space-y-3">
                            {footerLinks.map((link, idx) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="group inline-flex items-center gap-2 text-xs text-[#A39E93] hover:text-white transition-colors uppercase tracking-wider font-mono"
                                    >
                                        <span className="text-[10px] text-[#D4AF37]/60">0{idx + 1}</span>
                                        <span>{link.name}</span>
                                        <ArrowUpRight size={13} className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all text-[#D4AF37]" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Collections */}
                    <div className="space-y-4 col-span-1">
                        <h4 className="text-[10px] font-bold font-mono uppercase tracking-[0.35em] text-[#D4AF37]">
                            COLLECTIONS 2026
                        </h4>
                        <ul className="space-y-3 font-mono text-xs text-[#A39E93]">
                            <li className="hover:text-white transition-colors cursor-pointer uppercase tracking-wider">CICATRICE • 240g/m²</li>
                            <li className="hover:text-white transition-colors cursor-pointer uppercase tracking-wider">GBOYA • Sérigraphie</li>
                            <li className="hover:text-white transition-colors cursor-pointer uppercase tracking-wider">NICKOLO • Caps 3D</li>
                            <li className="hover:text-white transition-colors cursor-pointer uppercase tracking-wider">BOLINGO • Capsule</li>
                        </ul>
                    </div>

                    {/* Column 4: Contact & Social */}
                    <div className="space-y-4 col-span-1 md:col-span-1">
                        <h4 className="text-[10px] font-bold font-mono uppercase tracking-[0.35em] text-[#D4AF37]">
                            CONTACT & SOCIAL
                        </h4>
                        <div className="space-y-4">
                            <a href="mailto:hello@paroledaine.com" className="group block">
                                <span className="text-[9px] font-mono text-[#A39E93] block uppercase tracking-widest">Service Client</span>
                                <span className="text-xs font-mono text-white group-hover:text-[#F4E3A1] transition-colors">hello@paroledaine.com</span>
                            </a>
                            <div className="flex gap-3 pt-1">
                                {socialLinks.map((social) => (
                                    <Link
                                        key={social.name}
                                        href={social.href}
                                        className="w-10 h-10 rounded-full border border-white/10 bg-[#0F0F14] flex items-center justify-center text-[#A39E93] hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all duration-300 shadow-md"
                                        aria-label={social.name}
                                    >
                                        {social.icon}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>

                {/* Bottom Bar (Clean flex layout prevents overlapping text) */}
                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
                    <p className="text-[10px] font-mono uppercase tracking-widest text-[#A39E93]">
                        © {currentYear} Parole d&apos;Aîné • Tous droits réservés
                    </p>

                    <motion.div
                        initial={{ opacity: 0.7 }}
                        whileHover={{ opacity: 1 }}
                        className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#A39E93]"
                    >
                        DESIGNED BY <span className="text-[#D4AF37] font-bold">NEXUS PARTNERS</span>
                    </motion.div>
                </div>
            </div>
        </footer>
    );
}
