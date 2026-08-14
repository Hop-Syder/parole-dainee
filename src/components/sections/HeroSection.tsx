/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description Hero Section for Parole d'Aîné with Mobile-First Optimization
 * @created 2026-01-16
 * @updated 2026-02-14
 * 🌐 ceo.nexuspartners.xyz
 * 📧 daoudaabassichristian@gmail.com
 */

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ShoppingBag, ArrowRight } from 'lucide-react';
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
        <section className="relative min-h-[92vh] md:min-h-screen bg-[#050505] flex items-center justify-center overflow-hidden pt-20 pb-16">
            {/* Background Image with Depth Gradient */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/acceuil/header.png"
                    alt="Parole d'Aîné Hero Background"
                    fill
                    className="object-cover opacity-35 select-none scale-105"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-[#050505]" />
            </div>

            {/* Content Container */}
            <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center flex flex-col items-center justify-center max-w-5xl">
                {/* Brand Tagline Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md mb-6"
                >
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[10px] md:text-xs font-mono tracking-[0.3em] uppercase text-white/90 font-bold">
                        {t.hero.tagline}
                    </span>
                </motion.div>

                {/* Massive Hero Heading */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.15 }}
                    className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-white tracking-tighter uppercase leading-[0.9] mb-6"
                >
                    {t.hero.brandNameTop} <br className="hidden sm:inline" />
                    <span className="text-white/30">{t.hero.brandNameBottom}</span>
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="text-sm sm:text-base md:text-lg text-white/70 font-sans max-w-2xl leading-relaxed mb-10 text-balance"
                >
                    {t.hero.subtitle}
                </motion.p>

                {/* Action Buttons (Mobile-first stacked on small screens, row on sm+) */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.45 }}
                    className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
                >
                    <Link
                        href="/boutique"
                        className="w-full sm:w-auto min-h-[52px] px-8 py-4 bg-white text-black font-black text-xs uppercase tracking-widest rounded-xl hover:bg-neutral-200 active:scale-95 transition-all flex items-center justify-center gap-3 shadow-2xl group"
                    >
                        <ShoppingBag size={16} />
                        <span>{t.hero.ctaShop}</span>
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Link>

                    <button
                        type="button"
                        onClick={scrollToCollections}
                        className="w-full sm:w-auto min-h-[52px] px-8 py-4 bg-white/5 border border-white/20 text-white font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-white/10 active:scale-95 transition-all flex items-center justify-center gap-2"
                    >
                        <span>{t.hero.cta}</span>
                        <ArrowDown size={14} />
                    </button>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.4, y: [0, 8, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                    onClick={scrollToCollections}
                    className="hidden md:flex flex-col items-center gap-2 mt-16 cursor-pointer text-white/50 hover:text-white transition-colors"
                >
                    <span className="text-[9px] font-mono uppercase tracking-widest">Défiler</span>
                    <ArrowDown size={14} />
                </motion.div>
            </div>
        </section>
    );
}
