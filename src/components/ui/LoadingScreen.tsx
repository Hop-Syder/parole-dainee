/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description Loading Screen with Water Fill Animation for "L'Ombre et la Lumière" concept
 * @created 2026-01-19
 * @updated 2026-01-19
 * 🌐 ceo.nexuspartners.xyz
 * 📧 daoudaabassichristian@gmail.com
 */

'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

export default function LoadingScreen() {
    const { t } = useLanguage();
    const statusText = <>Design by <br /> Nexus Partners ...</>; // Static text for signature
    return (
        <motion.div
            initial={{ y: 0 }}
            exit={{ y: "-100vh" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[var(--layer-loading)] bg-[#050505] flex items-center justify-center pointer-events-none"
        >
            <div className="relative text-center">
                <div style={{ transform: 'scale(0.6)' }}>
                    {/* Background Text (Outline) */}
                    <h2
                        className="text-monumental text-transparent mix-blend-difference"
                        style={{
                            WebkitTextStroke: '1px rgba(255, 255, 255, 0.2)',
                            lineHeight: '1.1' // Increased spacing
                        }}
                    >
                        {t.hero.brandNameTop} <br /> {t.hero.brandNameBottom}
                    </h2>

                    {/* Filling Text (Water Fill Effect) */}
                    <motion.div
                        initial={{ height: "0%" }}
                        animate={{ height: "100%" }}
                        transition={{ duration: 3, ease: "easeInOut" }}
                        className="absolute bottom-0 left-0 right-0 overflow-hidden"
                    >
                        <h2
                            className="text-monumental text-white"
                            style={{ lineHeight: '1.1' }}
                        >
                            {t.hero.brandNameTop} <br /> {t.hero.brandNameBottom}
                        </h2>
                    </motion.div>
                </div>
            </div>

            {/* Technical status - Positioned at bottom of screen */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute bottom-20 md:bottom-10 left-0 w-full text-center text-[10px] font-mono text-white/30 tracking-[0.5em] uppercase"
            >
                {statusText}
            </motion.p>
        </motion.div>
    );
}
