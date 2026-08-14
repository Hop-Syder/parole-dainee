/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description Infinite Scrolling Marquee Component for "L'Ombre et la Lumière" concept
 * @created 2026-01-19
 * @updated 2026-01-19
 * 🌐 ceo.nexuspartners.xyz
 * 📧 daoudaabassichristian@gmail.com
 */

'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';


export default function Marquee() {
    const { t } = useLanguage();
    return (
        <div className="relative py-12 md:py-20 bg-[#050505] overflow-hidden border-y border-white/5">
            <div className="flex whitespace-nowrap">
                <motion.div
                    animate={{ x: ["0%", "-100%"] }}
                    transition={{
                        repeat: Infinity,
                        repeatType: "loop",
                        duration: 200,
                        ease: "linear",
                    }}
                    className="flex shrink-0 items-center gap-8 px-4"
                >
                    {[...Array(5)].map((_, i) => (
                        <span
                            key={i}
                            className="text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter text-transparent"
                            style={{ WebkitTextStroke: '1px rgba(255, 255, 255, 0.2)' }}
                        >
                            {t.marquee} •&nbsp;
                        </span>
                    ))}
                </motion.div>

                <motion.div
                    animate={{ x: ["0%", "-100%"] }}
                    transition={{
                        repeat: Infinity,
                        repeatType: "loop",
                        duration: 120,
                        ease: "linear",
                    }}
                    className="flex shrink-0 items-center gap-8 px-4"
                >
                    {[...Array(5)].map((_, i) => (
                        <span
                            key={i}
                            className="text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter text-transparent"
                            style={{ WebkitTextStroke: '1px rgba(255, 255, 255, 0.2)' }}
                        >
                            {t.marquee} •&nbsp;
                        </span>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
