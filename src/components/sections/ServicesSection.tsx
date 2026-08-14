/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description Services Section with Floating Preview (Haute Couture Aesthetic & Anti-Overlap)
 * @created 2026-01-19
 * @updated 2026-08-14
 * 🌐 ceo.nexuspartners.xyz
 * 📧 daoudaabassichristian@gmail.com
 */

'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import SectionPanel from '@/components/ui/SectionPanel';

interface ServiceItemProps {
    service: { title: string; image: string };
    index: number;
    isActive: boolean;
    onHover: () => void;
}

function ServiceItem({ service, index, isActive, onHover }: ServiceItemProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`group py-8 px-6 md:px-8 flex flex-col cursor-pointer rounded-2xl transition-all duration-300 ${
                isActive
                    ? 'bg-[#0F0F14] border border-[#D4AF37]/40 shadow-[0_10px_30px_rgba(212,175,55,0.1)]'
                    : 'bg-white/5 border border-white/5 hover:border-white/20'
            }`}
            onMouseEnter={onHover}
            onClick={onHover}
        >
            <div className="w-full flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                    <span className="text-xs sm:text-sm font-mono text-[#D4AF37] font-bold">0{index + 1}</span>
                    <h3 className={`font-luxury text-xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white transition-transform duration-300 leading-tight break-words ${
                        isActive ? 'text-[#F4E3A1]' : 'group-hover:text-white'
                    }`}>
                        {service.title}
                    </h3>
                </div>
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full border flex items-center justify-center transition-all duration-300 shrink-0 ${
                    isActive ? 'bg-[#D4AF37] text-black border-[#D4AF37]' : 'border-white/20 text-white group-hover:border-[#D4AF37]'
                }`}>
                    <ArrowUpRight size={18} className={`transition-transform ${isActive ? 'rotate-45' : ''}`} />
                </div>
            </div>

            {/* Mobile Image Preview */}
            <AnimatePresence>
                {isActive && (
                    <motion.div
                        initial={{ height: 0, opacity: 0, marginTop: 0 }}
                        animate={{ height: 220, opacity: 1, marginTop: 24 }}
                        exit={{ height: 0, opacity: 0, marginTop: 0 }}
                        className="w-full lg:hidden overflow-hidden rounded-xl relative shadow-xl"
                    >
                        <div className="relative w-full h-full">
                            <Image
                                src={service.image}
                                alt={service.title}
                                fill
                                className="object-cover filter brightness-90"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-transparent" />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

export default function ServicesSection() {
    const { t } = useLanguage();

    const translatedServices = [
        {
            title: t.services.items.identity,
            image: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?q=80&w=2070&auto=format&fit=crop',
        },
        {
            title: t.services.items.advertising,
            image: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?q=80&w=2070&auto=format&fit=crop',
        },
        {
            title: t.services.items.web,
            image: 'https://images.unsplash.com/photo-1581291518062-c940656bdc35?q=80&w=2070&auto=format&fit=crop',
        },
    ];

    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <SectionPanel id="services" className="relative overflow-hidden py-20 md:py-32 bg-[#070709]">
            <div className="container mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                    {/* Left Content */}
                    <div className="relative z-10">
                        <div className="mb-12 md:mb-16">
                            <span className="text-xs font-mono text-[#D4AF37] uppercase tracking-[0.3em] font-bold block mb-3">
                                {t.services.badge}
                            </span>
                            <h2 className="font-luxury text-3xl sm:text-5xl md:text-6xl font-bold text-white leading-[1.12] uppercase text-balance">
                                {t.services.titlePart1} <br />
                                <span className="gold-gradient-text block mt-1">{t.services.titlePart2}</span>
                            </h2>
                        </div>

                        <div className="flex flex-col gap-4">
                            {translatedServices.map((service, index) => (
                                <ServiceItem
                                    key={index}
                                    index={index}
                                    service={service}
                                    isActive={activeIndex === index}
                                    onHover={() => setActiveIndex(index)}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Right Image Preview (Sticky layout safety) */}
                    <div className="hidden lg:block sticky top-28 h-[540px] w-full rounded-2xl overflow-hidden bg-[#0F0F14] border border-[#D4AF37]/30 shadow-2xl">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeIndex}
                                initial={{ opacity: 0, scale: 1.05 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.4, ease: "circOut" }}
                                className="absolute inset-0"
                            >
                                <Image
                                    src={translatedServices[activeIndex].image}
                                    alt={translatedServices[activeIndex].title}
                                    fill
                                    className="object-cover filter brightness-90"
                                    priority
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-transparent" />
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </SectionPanel>
    );
}
