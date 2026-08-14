/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description Heritage & Cultural Storytelling Section - Parole d'Aîné Dahomey
 * @created 2026-08-14
 * @updated 2026-08-14
 * 🌐 ceo.nexuspartners.xyz
 * 📧 daoudaabassichristian@gmail.com
 */

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Feather, Shield, Crown, Sparkles } from 'lucide-react';
import Image from 'next/image';

export default function HeritageStorySection() {
    return (
        <section className="relative py-24 md:py-36 bg-[#070709] border-t border-[#D4AF37]/20 overflow-hidden text-white">
            {/* Background Texture & Ambient Glow */}
            <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#D4AF37]/5 rounded-full blur-[160px] pointer-events-none" />

            <div className="container mx-auto relative z-10">
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                    
                    {/* Visual Aspect (Left Col 5) */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:col-span-5 relative"
                    >
                        <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden border border-[#D4AF37]/30 shadow-[0_0_40px_rgba(212,175,55,0.15)] group">
                            <Image
                                src="/CICATRICE/TEE-CICATRICE-2.jpeg"
                                alt="Héritage Dahoméen & Philosophie Parole d'Aîné"
                                fill
                                className="object-cover filter brightness-90 group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-black/30" />
                            
                            {/* Floating Cultural Seal */}
                            <div className="absolute bottom-6 left-6 right-6 p-5 rounded-xl glass-luxury-gold flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-[#D4AF37] text-black flex items-center justify-center font-luxury font-bold text-xl shrink-0">
                                    𝚿
                                </div>
                                <div>
                                    <h4 className="font-luxury text-sm font-bold text-white uppercase tracking-wider">
                                        L&apos;Esprit de l&apos;Aîné
                                    </h4>
                                    <p className="text-[11px] font-mono text-[#F4E3A1]/80">
                                        &ldquo;Le mot prononcé par un aîné est une boussole pour la jeunesse.&rdquo;
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Narrative Aspect (Right Col 7) */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="lg:col-span-7 flex flex-col gap-6"
                    >
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#14141A] border border-[#D4AF37]/30 text-[10px] font-mono uppercase tracking-[0.3em] text-[#F4E3A1] w-max">
                            <Sparkles size={12} className="text-[#D4AF37]" />
                            Maison d&apos;Héritage & Création • Abomey-Calavi
                        </span>

                        <h2 className="font-luxury text-3xl sm:text-5xl lg:text-6xl font-bold uppercase text-white leading-[1.12] text-balance">
                            La Parole d&apos;un Aîné <br />
                            <span className="gold-gradient-text">est un Trésor d&apos;Éternité</span>
                        </h2>

                        <p className="text-sm sm:text-base text-[#A39E93] font-sans-clean leading-relaxed text-balance">
                            Fondée au cœur du Bénin, <strong className="text-white">Parole d&apos;Aîné</strong> réinvente le streetwear contemporain en y insufflant la sagesse, les symboles royaux et la puissance esthétique de l&apos;ancien Dahomey. Chaque vêtement est pensé comme une pièce de collection, alliant coton ultra-dense 240g/m², broderies haute précision et coupes minimalistes.
                        </p>

                        {/* 3 Pillars Grid */}
                        <div className="grid sm:grid-cols-3 gap-4 mt-4">
                            <div className="p-5 rounded-xl bg-[#0F0F14] border border-[#D4AF37]/20 flex flex-col gap-2">
                                <Crown size={20} className="text-[#D4AF37]" />
                                <h4 className="font-luxury text-xs font-bold uppercase tracking-wider text-white">
                                    Noblesse
                                </h4>
                                <p className="text-[11px] text-[#A39E93] leading-relaxed">
                                    Textiles lourds et finitions dignes de la haute couture.
                                </p>
                            </div>

                            <div className="p-5 rounded-xl bg-[#0F0F14] border border-[#D4AF37]/20 flex flex-col gap-2">
                                <Feather size={20} className="text-[#D4AF37]" />
                                <h4 className="font-luxury text-xs font-bold uppercase tracking-wider text-white">
                                    Sagesse
                                </h4>
                                <p className="text-[11px] text-[#A39E93] leading-relaxed">
                                    Symbole et maxime sérigraphiée sur chaque pièce.
                                </p>
                            </div>

                            <div className="p-5 rounded-xl bg-[#0F0F14] border border-[#D4AF37]/20 flex flex-col gap-2">
                                <Shield size={20} className="text-[#D4AF37]" />
                                <h4 className="font-luxury text-xs font-bold uppercase tracking-wider text-white">
                                    Authenticité
                                </h4>
                                <p className="text-[11px] text-[#A39E93] leading-relaxed">
                                    Conception locale & diffusion internationale.
                                </p>
                            </div>
                        </div>

                    </motion.div>

                </div>
            </div>
        </section>
    );
}
