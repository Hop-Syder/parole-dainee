/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description Hero Section for Parole d'Aîné with Haute Couture Aesthetic & Anti-Overlap Protection
 * @created 2026-01-16
 * @updated 2026-08-14
 * 🌐 ceo.nexuspartners.xyz
 * 📧 daoudaabassichristian@gmail.com
 */

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ShoppingBag, ArrowRight, Sparkles } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

export default function HeroSection() {
    const { t } = useLanguage();

    const scrollToCollections = () => {
        const target = document.getElementById('collections');
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="relative min-h-[92vh] md:min-h-screen bg-[#070709] flex items-center justify-center overflow-hidden pt-28 md:pt-36 pb-20 md:pb-28">
            {/* Background Image with Ambient Glows */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/acceuil/header.png"
                    alt="Parole d'Aîné Hero Background"
                    fill
                    className="object-cover opacity-25 select-none scale-105 filter brightness-75 contrast-110"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#070709] via-[#070709]/70 to-[#070709]" />
                <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/10 rounded-full blur-[140px] pointer-events-none" />
            </div>

            {/* Content Container (Safe Spacing & Padding) */}
            <div className="container mx-auto relative z-10 text-center flex flex-col items-center justify-center max-w-5xl">
                
                {/* Brand Tagline Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#14141A]/90 border border-[#D4AF37]/30 backdrop-blur-md mb-6 sm:mb-8 shadow-[0_0_20px_rgba(212,175,55,0.1)]"
                >
                    <Sparkles size={13} className="text-[#D4AF37] animate-pulse" />
                    <span className="text-[10px] sm:text-xs font-mono tracking-[0.3em] uppercase text-[#F4E3A1] font-semibold">
                        {t.hero.tagline}
                    </span>
                </motion.div>

                {/* Massive Hero Heading (Clean Line Height prevents overlaps) */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.15 }}
                    className="font-luxury text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight uppercase leading-[1.08] sm:leading-[1.05] mb-6 md:mb-8 text-balance"
                >
                    {t.hero.brandNameTop} <br className="hidden sm:inline" />
                    <span className="gold-gradient-text block sm:inline font-normal">
                        {t.hero.brandNameBottom}
                    </span>
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="text-sm sm:text-base md:text-lg text-[#A39E93] font-sans-clean max-w-2xl leading-relaxed mb-10 md:mb-12 text-balance px-2"
                >
                    {t.hero.subtitle}
                </motion.p>

                {/* Action Buttons (Responsive Layout prevents stacking collisions) */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.45 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full sm:w-auto px-4"
                >
                    <Link
                        href="/boutique"
                        className="w-full sm:w-auto min-h-[54px] px-8 py-4 bg-gradient-to-r from-[#D4AF37] via-[#F4E3A1] to-[#D4AF37] text-black font-bold text-xs uppercase tracking-[0.25em] rounded-xl hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(212,175,55,0.3)] group"
                    >
                        <ShoppingBag size={16} />
                        <span>{t.hero.ctaShop}</span>
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Link>

                    <button
                        type="button"
                        onClick={scrollToCollections}
                        className="w-full sm:w-auto min-h-[54px] px-8 py-4 bg-[#0F0F14]/90 border border-[#D4AF37]/30 text-white font-semibold text-xs uppercase tracking-[0.25em] rounded-xl hover:border-[#D4AF37] hover:bg-[#14141A] active:scale-95 transition-all flex items-center justify-center gap-2"
                    >
                        <span>{t.hero.cta}</span>
                        <ArrowDown size={14} className="text-[#D4AF37]" />
                    </button>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.6, y: [0, 8, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                    onClick={scrollToCollections}
                    className="hidden md:flex flex-col items-center gap-2 mt-16 cursor-pointer text-[#A39E93] hover:text-[#D4AF37] transition-colors select-none"
                >
                    <span className="text-[10px] font-mono uppercase tracking-[0.3em]">Défiler</span>
                    <ArrowDown size={14} />
                </motion.div>

            </div>
        </section>
    );
}
