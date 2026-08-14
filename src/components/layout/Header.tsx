/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description Premium Responsive Navigation Header with Live Cart Drawer Trigger
 * @created 2026-01-16
 * @updated 2026-02-14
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
            setIsScrolled(window.scrollY > 15);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-[50] transition-all duration-300 ${isScrolled
                ? 'bg-black/85 backdrop-blur-xl border-b border-white/10 py-3 md:py-4 shadow-xl'
                : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-4 md:py-6'
                }`}
        >
            <div className="container mx-auto px-4 sm:px-6">
                <div className="flex items-center justify-between">
                    {/* Left: Mobile Menu Toggle Button & Desktop Nav */}
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="md:hidden w-11 h-11 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white active:scale-95 transition-all"
                            aria-label="Menu de navigation"
                        >
                            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>

                        {/* Desktop Navigation Links */}
                        <nav className="hidden md:flex items-center gap-8 lg:gap-10">
                            {navLinks.map((link) => {
                                const isActive = pathname === link.href;
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className={`relative text-xs uppercase tracking-[0.25em] font-bold py-2 transition-colors duration-300 ${isActive
                                            ? 'text-white'
                                            : 'text-white/60 hover:text-white'
                                            }`}
                                    >
                                        {link.label}
                                        {isActive && (
                                            <motion.div
                                                layoutId="activeNavIndicator"
                                                className="absolute bottom-0 left-0 right-0 h-[2px] bg-white shadow-[0_0_8px_white]"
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
                        className="group flex flex-col items-center justify-center text-center"
                    >
                        <span className="text-base sm:text-xl md:text-2xl font-black tracking-tighter text-white uppercase leading-none group-hover:opacity-80 transition-opacity">
                            {t.hero.brandNameTop} <span className="text-white/40">{t.hero.brandNameBottom}</span>
                        </span>
                        <span className="text-[8px] font-mono tracking-[0.3em] uppercase text-white/30 hidden sm:block mt-0.5">
                            Abomey-Calavi
                        </span>
                    </Link>

                    {/* Right: Language Switcher & Cart Drawer Trigger */}
                    <div className="flex items-center gap-3 sm:gap-4">
                        <LanguageSwitcher />

                        {/* Cart Button with Live Badge & Drawer Trigger */}
                        <button
                            type="button"
                            onClick={openCart}
                            className="relative min-w-[44px] min-h-[44px] px-3.5 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white hover:text-black text-white transition-all flex items-center justify-center gap-2 group active:scale-95 shadow-lg"
                            aria-label={`${t.nav.cart} (${totalCount} articles)`}
                        >
                            <ShoppingBag size={18} className="group-hover:scale-110 transition-transform" />

                            {/* Badge */}
                            <AnimatePresence>
                                {totalCount > 0 && (
                                    <motion.span
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        exit={{ scale: 0 }}
                                        className="bg-emerald-400 text-black text-[10px] font-black rounded-full px-1.5 py-0.5 min-w-[18px] text-center font-mono leading-none shadow-md"
                                    >
                                        {totalCount}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Drawer Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="md:hidden fixed inset-x-0 top-[73px] bg-black/95 backdrop-blur-2xl border-b border-white/10 p-6 z-40 shadow-2xl flex flex-col gap-5"
                    >
                        <nav className="flex flex-col gap-3">
                            {navLinks.map((link) => {
                                const isActive = pathname === link.href;
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={`px-4 py-3.5 rounded-xl font-black uppercase text-base tracking-wider transition-all flex items-center justify-between ${isActive
                                            ? 'bg-white text-black font-black'
                                            : 'bg-white/5 text-white/80 hover:bg-white/10'
                                            }`}
                                    >
                                        <span>{link.label}</span>
                                        {isActive && <span className="w-2 h-2 rounded-full bg-black" />}
                                    </Link>
                                );
                            })}
                        </nav>

                        {/* Quick Action in Mobile Menu */}
                        <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                            <span className="text-xs text-white/40 font-mono">
                                Parole d&apos;Aîné • Official Store
                            </span>
                            <button
                                onClick={() => {
                                    setIsMobileMenuOpen(false);
                                    openCart();
                                }}
                                className="flex items-center gap-2 text-xs font-bold text-emerald-400 font-mono"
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
