/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description Infinite Scrolling Marquee Component - Haute Couture Brand Banner
 * @created 2026-01-19
 * @updated 2026-08-14
 * 🌐 ceo.nexuspartners.xyz
 * 📧 daoudaabassichristian@gmail.com
 */

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

export default function Marquee() {
    const { t } = useLanguage();

    const marqueeText = t.marquee || "PAROLE D'AÎNÉ • ÉDITION LIMITÉE • HÉRITAGE DAHOMÉEN • HAUTE COUTURE";

    return (
        <section className="relative py-8 md:py-14 bg-[#070709] overflow-hidden border-y border-[#D4AF37]/20 select-none">
            <div className="flex whitespace-nowrap overflow-hidden">
                <motion.div
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                        repeat: Infinity,
                        repeatType: "loop",
                        duration: 35,
                        ease: "linear",
                    }}
                    className="flex shrink-0 items-center gap-10 md:gap-16 pr-10 md:pr-16"
                >
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="flex items-center gap-10 md:gap-16">
                            <span
                                className="font-luxury text-4xl sm:text-6xl md:text-7xl font-bold uppercase tracking-widest text-transparent"
                                style={{ WebkitTextStroke: '1px rgba(212, 175, 55, 0.4)' }}
                            >
                                {marqueeText}
                            </span>
                            <span className="text-xl md:text-2xl text-[#D4AF37] opacity-80">✦</span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
