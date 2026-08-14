/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description Design Studio Page - Portfolio & Services showcasing premium visual identities
 * @created 2026-01-19
 * @updated 2026-01-19
 * 🌐 ceo.nexuspartners.xyz
 * 📧 daoudaabassichristian@gmail.com
 */

'use client';

import { motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import { ArrowRight, Layers, Palette, Monitor, Send } from 'lucide-react';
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
        icon: <Palette className="w-8 h-8" />,
        image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop",
        tags: ["Logo", "Typography", "Styleguide"]
    },
    {
        id: 2,
        title: "social",
        icon: <Send className="w-8 h-8" />,
        image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1974&auto=format&fit=crop",
        tags: ["Instagram", "Content", "Motion"]
    },
    {
        id: 3,
        title: "digital",
        icon: <Monitor className="w-8 h-8" />,
        image: "https://images.unsplash.com/photo-1581291518062-c940656bdc35?q=80&w=2070&auto=format&fit=crop",
        tags: ["UI/UX", "Web Design", "Apps"]
    },
    {
        id: 4,
        title: "print",
        icon: <Layers className="w-8 h-8" />,
        image: "https://images.unsplash.com/photo-1544476915-ed1370594142?q=80&w=1974&auto=format&fit=crop",
        tags: ["Books", "Flyers", "Packaging"]
    }
];

const ServiceCard = ({ service, index, t }: { service: DesignService, index: number, t: TranslationType }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className="group relative flex flex-col gap-6"
        >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-[#0A0A0A] border border-white/5">
                <Image
                    src={service.image}
                    alt={t.designPage.services[service.title]}
                    fill
                    className="object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 grayscale hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                <div className="absolute top-8 left-8 w-16 h-16 bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-colors duration-500">
                    {service.icon}
                </div>

                <div className="absolute bottom-8 left-8 right-8">
                    <div className="flex flex-wrap gap-2 mb-4">
                        {service.tags.map((tag: string) => (
                            <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold text-white/60 tracking-widest uppercase">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            <div className="px-2">
                <h3 className="text-3xl font-black text-white uppercase tracking-tighter leading-none group-hover:text-white/80 transition-colors">
                    {t.designPage.services[service.title]}
                </h3>
                <Link
                    href="/contact"
                    className="mt-4 flex items-center gap-3 group/link"
                >
                    <span className="text-xs font-bold uppercase tracking-[0.3em] text-white/30 group-hover/link:text-white transition-colors">Discuter du projet</span>
                    <div className="h-[1px] w-8 bg-white/10 group-hover/link:w-12 group-hover/link:bg-white transition-all" />
                </Link>
            </div>
        </motion.div>
    );
};

export default function DesignPage() {
    const { t } = useLanguage();

    return (
        <div className="min-h-screen bg-[#050505] selection:bg-white selection:text-black">
            <Header />

            <main className="pt-24 md:pt-32">
                {/* Hero Section */}
                <section className="relative py-20 md:py-40 overflow-hidden border-none bg-transparent m-0">
                    <div className="container relative z-10">
                        <div className="max-w-5xl">
                            <motion.span
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="text-xs font-bold text-white/50 tracking-[0.6em] uppercase mb-8 block"
                            >
                                STUDIO GRAPHIQUE / {t.designPage.subtitle}
                            </motion.span>

                            <motion.h1
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, ease: "circOut" }}
                                className="text-[12vw] md:text-[8vw] font-black text-white leading-[0.85] tracking-tighter uppercase mb-12"
                            >
                                {t.designPage.title.split(' ').map((word: string, i: number) => (
                                    <span key={i} className={i === 1 ? "text-white/20" : ""}>{word}<br /></span>
                                ))}
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5, duration: 1 }}
                                className="text-xl md:text-2xl text-white/40 max-w-2xl font-medium leading-relaxed"
                            >
                                {t.designPage.description}
                            </motion.p>
                        </div>
                    </div>

                    {/* Watermark */}
                    <h2 className="absolute top-1/2 right-0 -translate-y-1/2 text-[30vw] font-black text-transparent leading-none select-none pointer-events-none opacity-[0.03] rotate-90"
                        style={{ WebkitTextStroke: '2px white' }}>
                        CREATIVE
                    </h2>
                </section>

                {/* Services Grid */}
                <section className="py-20 md:py-40 bg-transparent border-none m-0">
                    <div className="container">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-12 gap-y-32">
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

                {/* Case Study / Showcase Section */}
                {/* Case Study / Showcase Section */}
                <section className="py-40 px-6">
                    <div className="container">
                        <div className="bg-[#0A0A0A]/50 backdrop-blur-sm border border-white/5 text-white p-12 md:p-32 rounded-[48px] overflow-hidden relative flex flex-col items-center justify-center text-center">

                            {/* Decorative Background */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0%,transparent_70%)] pointer-events-none" />
                            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 contrast-150 brightness-100" />

                            <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
                                <span className="inline-block px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs font-black tracking-[0.3em] uppercase mb-8 opacity-60 backdrop-blur-sm">
                                    Portfolio Highlight
                                </span>

                                <h2 className="text-3xl md:text-5xl font-black uppercase leading-[0.9] tracking-tighter mb-8 md:mb-10 text-white">
                                    Une vision <br /> qui <span className="italic text-white/40">marque.</span>
                                </h2>

                                <p className="text-sm md:text-2xl font-medium leading-relaxed mb-8 md:mb-12 opacity-60 max-w-2xl mx-auto text-balance text-white/80">
                                    De la conception de logos minimalistes aux campagnes publicitaires d&apos;envergure, nous créons des univers visuels mémorables.
                                </p>

                                <Link
                                    href="/contact"
                                    className="group relative inline-flex items-center gap-4 bg-transparent border border-white text-white px-12 py-6 rounded-full font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl hover:shadow-2xl hover:bg-white/10"
                                >
                                    <span>Démarrer un projet</span>
                                    <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Process Section */}
                <section className="py-40 bg-transparent border-none m-0">
                    <div className="container">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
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
                                    className="flex flex-col gap-6"
                                >
                                    <span className="text-6xl font-black text-white/5">{item.step}</span>
                                    <h4 className="text-2xl font-black text-white uppercase tracking-tighter">{item.title}</h4>
                                    <p className="text-white/40 leading-relaxed">{item.text}</p>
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
