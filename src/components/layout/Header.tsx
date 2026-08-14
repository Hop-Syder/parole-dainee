/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description Premium Responsive Navigation Header with Anti-Overlap & Gold Luxury Aesthetic
 * @created 2026-01-16
 * @updated 2026-08-14
 * 🌐 ceo.nexuspartners.xyz
 * 📧 daoudaabassichristian@gmail.com
 */

'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import LanguageSwitcher from '@/components/ui/LanguageSwitcher';
import { useLanguage } from '@/context/LanguageContext';
import { useCart } from '@/context/CartContext';

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { t } = useLanguage();
    const { totalCount, openCart } = useCart();
    const pathname = usePathname();

    const navLinks = [
        { href: '/', label: t.nav.home },
        { href: '/boutique', label: t.nav.shop },
        { href: '/design', label: t.nav.design },
        { href: '/contact', label: t.nav.contact },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on resize to desktop
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setIsMobileMenuOpen(false);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-[var(--layer-header)] transition-all duration-500 ${
                isScrolled
                    ? 'bg-[#070709]/90 backdrop-blur-2xl border-b border-[#D4AF37]/20 py-0 shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
                    : 'bg-gradient-to-b from-[#070709]/95 via-[#070709]/60 to-transparent py-0'
            }`}
        >
            <div className="container mx-auto">
                <div className="flex min-h-[var(--header-height-mobile)] md:min-h-[var(--header-height-desktop)] items-center justify-between gap-4">
                    {/* Left: Mobile Menu Button & Desktop Navigation */}
                    <div className="flex items-center gap-4">
                        <button
                            type="button"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="md:hidden w-11 h-11 rounded-full border border-[#D4AF37]/30 bg-[#0F0F14]/80 flex items-center justify-center text-white active:scale-95 transition-all hover:border-[#D4AF37]"
                            aria-label="Toggle navigation menu"
                        >
                            {isMobileMenuOpen ? <X size={18} className="text-[#D4AF37]" /> : <Menu size={18} />}
                        </button>

                        {/* Desktop Navigation */}
                        <nav className="hidden md:flex items-center gap-7 lg:gap-9">
                            {navLinks.map((link) => {
                                const isActive = pathname === link.href;
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className={`relative text-[11px] uppercase tracking-[0.25em] font-medium py-1 transition-colors duration-300 ${
                                            isActive
                                                ? 'text-[#F4E3A1]'
                                                : 'text-white/70 hover:text-white'
                                        }`}
                                    >
                                        {link.label}
                                        {isActive && (
                                            <motion.div
                                                layoutId="activeNavIndicator"
                                                className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-[#D4AF37] to-[#F4E3A1] rounded-full shadow-[0_0_10px_rgba(212,175,55,0.6)]"
                                            />
                                        )}
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>

                    {/* Center: Brand Logo */}
                    <Link
                        href="/"
                        className="group flex flex-col items-center justify-center text-center select-none"
                    >
                        <span className="font-luxury text-lg sm:text-2xl lg:text-3xl font-bold tracking-tight text-white uppercase leading-none group-hover:text-[#F4E3A1] transition-colors duration-300">
                            {t.hero.brandNameTop} <span className="text-[#D4AF37] font-normal">{t.hero.brandNameBottom}</span>
                        </span>
                        <span className="text-[8px] font-mono tracking-[0.35em] uppercase text-[#A39E93]/70 hidden sm:block mt-1">
                            Abomey-Calavi • Bénin
                        </span>
                    </Link>

                    {/* Right: Language Switcher & Cart Drawer Trigger */}
                    <div className="flex items-center gap-3 sm:gap-4">
                        <LanguageSwitcher />

                        <button
                            type="button"
                            onClick={openCart}
                            className="relative min-w-[44px] min-h-[44px] px-3.5 py-2 rounded-full border border-[#D4AF37]/30 bg-[#0F0F14]/90 hover:bg-[#D4AF37] hover:text-black text-white transition-all flex items-center justify-center gap-2 group active:scale-95 shadow-lg hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]"
                            aria-label={`${t.nav.cart} (${totalCount} articles)`}
                        >
                            <ShoppingBag size={17} className="group-hover:scale-110 transition-transform text-[#D4AF37] group-hover:text-black" />

                            <AnimatePresence>
                                {totalCount > 0 && (
                                    <motion.span
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        exit={{ scale: 0 }}
                                        className="bg-[#D4AF37] text-black text-[10px] font-black rounded-full px-1.5 py-0.5 min-w-[18px] text-center font-mono leading-none shadow-md"
                                    >
                                        {totalCount}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Drawer Overlay (Safely positioned to avoid overlap) */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.25 }}
                        className="absolute inset-x-0 top-full bg-[#070709]/98 backdrop-blur-2xl border-b border-[#D4AF37]/20 p-6 shadow-2xl flex flex-col gap-6"
                    >
                        <nav className="flex flex-col gap-2.5">
                            {navLinks.map((link) => {
                                const isActive = pathname === link.href;
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={`px-4 py-3.5 rounded-xl font-luxury uppercase text-sm tracking-wider transition-all flex items-center justify-between ${
                                            isActive
                                                ? 'bg-[#D4AF37] text-black font-bold shadow-md'
                                                : 'bg-white/5 text-white/80 hover:bg-white/10 hover:text-white'
                                        }`}
                                    >
                                        <span>{link.label}</span>
                                        {isActive && <span className="w-2 h-2 rounded-full bg-black" />}
                                    </Link>
                                );
                            })}
                        </nav>

                        <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                            <span className="text-[10px] text-[#A39E93] font-mono tracking-widest uppercase">
                                Parole d&apos;Aîné • Official Store
                            </span>
                            <button
                                type="button"
                                onClick={() => {
                                    setIsMobileMenuOpen(false);
                                    openCart();
                                }}
                                className="flex items-center gap-2 text-xs font-bold text-[#D4AF37] font-mono"
                            >
                                <ShoppingBag size={14} />
                                <span>Panier ({totalCount})</span>
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
