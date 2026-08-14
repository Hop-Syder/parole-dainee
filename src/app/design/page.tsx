/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description Design Studio Page - Haute Couture Portfolio & Anti-Overlap Protection
 * @created 2026-01-19
 * @updated 2026-08-14
 * 🌐 ceo.nexuspartners.xyz
 * 📧 daoudaabassichristian@gmail.com
 */

'use client';

import { motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import { ArrowRight, Layers, Palette, Monitor, Send, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { TranslationType } from '@/translations';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

interface DesignService {
    id: number;
    title: 'identity' | 'social' | 'digital' | 'print';
    icon: React.ReactNode;
    image: string;
    tags: string[];
}

const designServices: DesignService[] = [
    {
        id: 1,
        title: "identity",
        icon: <Palette className="w-7 h-7" />,
        image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop",
        tags: ["Logo", "Typography", "Styleguide"]
    },
    {
        id: 2,
        title: "social",
        icon: <Send className="w-7 h-7" />,
        image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1974&auto=format&fit=crop",
        tags: ["Instagram", "Content", "Motion"]
    },
    {
        id: 3,
        title: "digital",
        icon: <Monitor className="w-7 h-7" />,
        image: "https://images.unsplash.com/photo-1581291518062-c940656bdc35?q=80&w=2070&auto=format&fit=crop",
        tags: ["UI/UX", "Web Design", "Apps"]
    },
    {
        id: 4,
        title: "print",
        icon: <Layers className="w-7 h-7" />,
        image: "https://images.unsplash.com/photo-1544476915-ed1370594142?q=80&w=1974&auto=format&fit=crop",
        tags: ["Books", "Flyers", "Packaging"]
    }
];

const ServiceCard = ({ service, index, t }: { service: DesignService; index: number; t: TranslationType }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className="group relative flex flex-col gap-6"
        >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[#0F0F14] border border-[#D4AF37]/25 shadow-2xl">
                <Image
                    src={service.image}
                    alt={t.designPage.services[service.title]}
                    fill
                    className="object-cover opacity-70 group-hover:opacity-100 group-hover:scale-108 transition-all duration-700 filter brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-black/30" />

                <div className="absolute top-6 left-6 w-14 h-14 bg-[#070709]/80 backdrop-blur-xl border border-[#D4AF37]/30 rounded-2xl flex items-center justify-center text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-black transition-colors duration-500 shadow-xl">
                    {service.icon}
                </div>

                <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex flex-wrap gap-2">
                        {service.tags.map((tag: string) => (
                            <span key={tag} className="px-3 py-1 bg-[#070709]/80 border border-[#D4AF37]/30 rounded-full text-[10px] font-mono font-bold text-[#F4E3A1] tracking-widest uppercase">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            <div className="px-1">
                <h3 className="font-luxury text-2xl sm:text-3xl font-bold text-white uppercase tracking-tight leading-snug group-hover:text-[#F4E3A1] transition-colors">
                    {t.designPage.services[service.title]}
                </h3>
                <Link
                    href="/contact"
                    className="mt-3 flex items-center gap-3 group/link"
                >
                    <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#A39E93] group-hover/link:text-[#D4AF37] transition-colors">Discuter du projet</span>
                    <div className="h-[1px] w-8 bg-[#D4AF37]/30 group-hover/link:w-12 group-hover/link:bg-[#D4AF37] transition-all" />
                </Link>
            </div>
        </motion.div>
    );
};

export default function DesignPage() {
    const { t } = useLanguage();

    return (
        <div className="min-h-screen bg-[#070709] text-white selection:bg-[#D4AF37] selection:text-black">
            <Header />

            <main className="pt-32 sm:pt-36 md:pt-40">
                {/* Hero Section (Safe Header Spacing) */}
                <section className="relative py-16 md:py-28 overflow-hidden bg-transparent">
                    <div className="container mx-auto relative z-10">
                        <div className="max-w-5xl">
                            <motion.span
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D4AF37]/30 bg-[#14141A] text-xs font-mono tracking-[0.3em] uppercase mb-8 text-[#F4E3A1]"
                            >
                                <Sparkles size={12} className="text-[#D4AF37]" />
                                STUDIO GRAPHIQUE / {t.designPage.subtitle}
                            </motion.span>

                            <motion.h1
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, ease: "circOut" }}
                                className="font-luxury text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.08] tracking-tight uppercase mb-8 text-balance"
                            >
                                Identités Visuelles <br />
                                <span className="gold-gradient-text">d&apos;Exception</span>
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.4, duration: 0.8 }}
                                className="text-base sm:text-xl text-[#A39E93] max-w-2xl font-sans-clean leading-relaxed text-balance"
                            >
                                {t.designPage.description}
                            </motion.p>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section className="py-16 md:py-28 bg-transparent">
                    <div className="container mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
                            {designServices.map((service, index) => (
                                <ServiceCard
                                    key={service.id}
                                    service={service}
                                    index={index}
                                    t={t}
                                />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Portfolio Highlight Section */}
                <section className="py-24 px-4 md:px-6">
                    <div className="container mx-auto">
                        <div className="bg-[#0F0F14] border border-[#D4AF37]/30 text-white p-8 md:p-24 rounded-[36px] overflow-hidden relative flex flex-col items-center justify-center text-center shadow-2xl">
                            <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
                                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D4AF37]/30 bg-white/5 text-xs font-mono tracking-[0.3em] uppercase mb-8 text-[#F4E3A1]">
                                    <Sparkles size={12} className="text-[#D4AF37]" />
                                    Portfolio Highlight
                                </span>

                                <h2 className="font-luxury text-3xl md:text-5xl font-bold uppercase leading-[1.1] tracking-tight mb-8 text-white text-balance">
                                    Une vision qui <span className="gold-gradient-text">marque l&apos;histoire.</span>
                                </h2>

                                <p className="text-sm md:text-xl font-sans-clean leading-relaxed mb-10 max-w-2xl mx-auto text-balance text-[#A39E93]">
                                    De la conception de logos minimalistes aux campagnes publicitaires d&apos;envergure, nous créons des univers visuels mémorables.
                                </p>

                                <Link
                                    href="/contact"
                                    className="group relative inline-flex items-center gap-4 bg-gradient-to-r from-[#D4AF37] to-[#F4E3A1] text-black px-10 py-5 rounded-xl font-luxury font-bold uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all shadow-xl min-h-[52px]"
                                >
                                    <span>Démarrer un projet</span>
                                    <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Process Section */}
                <section className="py-24 bg-transparent">
                    <div className="container mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            {[
                                { step: "01", title: "Analyse", text: "Immersion dans votre univers pour comprendre vos valeurs et vos objectifs." },
                                { step: "02", title: "Création", text: "Exploration graphique et développement conceptuel de votre identité." },
                                { step: "03", title: "Impact", text: "Déploiement de vos visuels sur tous vos supports de communication." }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.2 }}
                                    className="flex flex-col gap-4 p-6 rounded-2xl bg-[#0F0F14] border border-[#D4AF37]/20"
                                >
                                    <span className="font-luxury text-5xl font-bold text-[#D4AF37]/40">{item.step}</span>
                                    <h4 className="font-luxury text-xl font-bold text-white uppercase tracking-tight">{item.title}</h4>
                                    <p className="text-[#A39E93] text-sm leading-relaxed font-sans-clean">{item.text}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
            <WhatsAppButton />
        </div>
    );
}
