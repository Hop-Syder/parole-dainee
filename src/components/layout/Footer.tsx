/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description Simple structured footer with two-row grid layout
 * @created 2026-01-19
 * @updated 2026-01-19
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
        <footer className="relative bg-[#050505] text-white border-t border-white/5 pt-24 pb-12 overflow-hidden">
            {/* Background Massive Text */}
            <div className="absolute bottom-[-5%] left-1/2 -translate-x-1/2 pointer-events-none select-none w-full opacity-[0.02]">
                <h2 className="text-[25vw] font-black leading-none text-white tracking-tighter whitespace-nowrap text-center">
                    PAROLE D&apos;AÎNÉ
                </h2>
            </div>

            <div className="container relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 md:gap-12 lg:gap-8 mb-24 md:mb-32">
                    {/* Column 1: Brand & About */}
                    <div className="space-y-8 col-span-2 md:col-span-1">
                        <div>
                            <span className="text-xl font-condensed font-black tracking-tighter uppercase">
                                Parole d&apos;Aîné<span className="text-white/20">.</span>
                            </span>
                        </div>
                        <p className="text-sm text-white/40 leading-relaxed font-mono max-w-xs">
                            {t.footer.aboutDescription}
                        </p>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="space-y-8 col-span-1">
                        <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/20">MENU</h4>
                        <ul className="footer-nav-list">
                            {footerLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="group flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors"
                                    >
                                        <span className="font-mono text-[10px] opacity-20">0{footerLinks.indexOf(link) + 1}</span>
                                        {link.name}
                                        <ArrowUpRight size={14} className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Collections */}
                    <div className="space-y-8 col-span-1">
                        <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/20">COLLECTIONS</h4>
                        <ul className="footer-nav-list">
                            <li className="text-sm text-white/60 hover:text-white transition-colors cursor-pointer capitalize">CICATRICE</li>
                            <li className="text-sm text-white/60 hover:text-white transition-colors cursor-pointer capitalize">GBOYA</li>
                            <li className="text-sm text-white/60 hover:text-white transition-colors cursor-pointer capitalize">NICKOLO</li>
                            <li className="text-sm text-white/60 hover:text-white transition-colors cursor-pointer capitalize">BOLINGO</li>
                        </ul>
                    </div>

                    {/* Column 4: Contact & Social */}
                    <div className="space-y-8 col-span-2 md:col-span-1">
                        <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/20">CONTACT</h4>
                        <div className="footer-nav-list">
                            <a href="mailto:hello@paroledaine.com" className="group block space-y-3">
                                <span className="text-[10px] font-mono text-white/20 block">EMAIL</span>
                                <span className="text-sm text-white/60 group-hover:text-white transition-colors">hello@paroledaine.com</span>
                            </a>
                            <div className="space-y-4">
                                <span className="text-[10px] font-mono text-white/20 block">SOCIAL</span>
                                <div className="flex gap-4">
                                    {socialLinks.map((social) => (
                                        <Link
                                            key={social.name}
                                            href={social.href}
                                            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white transition-all duration-500"
                                        >
                                            {social.icon}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
                        <p className="text-[10px] uppercase tracking-widest text-white/20">
                            © {currentYear} Parole d&apos;Aîné<span className="hidden md:inline"> • </span><span className="md:hidden"><br /></span>{t.footer.rights}
                        </p>
                        <div className="flex gap-6">
                            <Link href="/privacy" className="text-[10px] uppercase tracking-widest text-white/20 hover:text-white transition-colors">Privacy Policy</Link>
                            <Link href="/terms" className="text-[10px] uppercase tracking-widest text-white/20 hover:text-white transition-colors">Terms of Service</Link>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0.2 }}
                        whileHover={{ opacity: 1 }}
                        className="text-[10px] uppercase tracking-[0.3em] text-white/40"
                    >
                        DESIGNED BY <span className="text-white font-bold underline decoration-white/20 underline-offset-4">NEXUS PARTNERS</span>
                    </motion.div>
                </div>
            </div>
        </footer>
    );
}
