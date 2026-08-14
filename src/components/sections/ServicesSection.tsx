/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description Services Section with Floating Image Effect for "L'Ombre et la Lumière" concept
 * @created 2026-01-19
 * @updated 2026-01-19
 * 🌐 ceo.nexuspartners.xyz
 * 📧 daoudaabassichristian@gmail.com
 */

'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import SectionPanel from '@/components/ui/SectionPanel';


function ServiceItem({ service, index, isActive, onHover }: { service: { title: string, image: string }, index: number, isActive: boolean, onHover: () => void }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`group py-10 px-8 flex flex-col cursor-pointer service-card rounded-xl ${isActive ? 'opacity-100 bg-white/5 border border-white/10' : 'opacity-40 hover:opacity-70 border border-transparent'}`}
            onMouseEnter={onHover}
            onClick={onHover}
        >
            <div className="w-full flex items-center justify-between">
                <div className="flex items-baseline gap-6">
                    <span className="text-sm font-mono text-white/50">0{index + 1}</span>
                    <h3 className={`text-4xl md:text-6xl font-bold tracking-tighter text-white transition-transform duration-500 ${isActive ? 'translate-x-4' : ''}`}>
                        {service.title}
                    </h3>
                </div>
                <div className={`w-12 h-12 rounded-full border border-white/20 flex items-center justify-center transition-all duration-300 ${isActive ? 'bg-white text-black rotate-[-45deg]' : 'group-hover:border-white'}`}>
                    <span className="text-xl">→</span>
                </div>
            </div>

            {/* Mobile Image Preview (Accordion) */}
            <AnimatePresence>
                {isActive && (
                    <motion.div
                        initial={{ height: 0, opacity: 0, marginTop: 0 }}
                        animate={{ height: 250, opacity: 1, marginTop: 32 }}
                        exit={{ height: 0, opacity: 0, marginTop: 0 }}
                        className="w-full lg:hidden overflow-hidden rounded-xl relative"
                    >
                        <div className="relative w-full h-full">
                            <Image
                                src={service.image}
                                alt={service.title}
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-black/10" />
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
        <SectionPanel id="services" className="relative overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
                {/* Left Content */}
                <div className="relative z-10">
                    <div className="mb-16">
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="text-sm font-mono text-white/40 uppercase tracking-widest mb-4"
                        >
                            {t.services.badge}
                        </motion.p>
                        <h2 className="text-4xl md:text-6xl font-condensed font-black text-white leading-[0.9]">
                            {t.services.titlePart1} <br />
                            <span className="text-white/20">{t.services.titlePart2}</span>
                        </h2>
                    </div>

                    <div className="service-block-gap">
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

                {/* Right Image Preview */}
                <div className="hidden lg:block sticky top-24 h-[600px] w-full rounded-2xl overflow-hidden bg-white/5 border border-white/5">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeIndex}
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.5, ease: "circOut" }}
                            className="absolute inset-0"
                        >
                            <Image
                                src={translatedServices[activeIndex].image}
                                alt={translatedServices[activeIndex].title}
                                fill
                                className="object-cover"
                                priority
                            />
                            <div className="absolute inset-0 bg-black/10" />
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </SectionPanel>
    );
}
