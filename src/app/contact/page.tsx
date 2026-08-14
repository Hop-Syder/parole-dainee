/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description Contact Page Redesign - Haute Couture & Anti-Overlap Protection
 * @created 2026-01-29
 * @updated 2026-08-14
 * 🌐 ceo.nexuspartners.xyz
 * 📧 daoudaabassichristian@gmail.com
 */

'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import SectionPanel from '@/components/ui/SectionPanel';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CustomCursor from '@/components/ui/CustomCursor';
import { Mail, Phone, MapPin, ArrowRight, Sparkles } from 'lucide-react';

export default function Contact() {
    const { t } = useLanguage();

    return (
        <div className="bg-[#070709] min-h-screen text-white selection:bg-[#D4AF37] selection:text-black">
            <CustomCursor />
            <Header />

            <main className="pt-36 sm:pt-40 md:pt-44 pb-28 px-4 md:px-8">
                <div className="container mx-auto">

                    {/* Intro Text (Safe Line Height prevents text collision) */}
                    <div className="text-center mb-16 md:mb-24 max-w-4xl mx-auto">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D4AF37]/30 bg-[#14141A] text-xs font-mono tracking-[0.3em] uppercase mb-6 text-[#F4E3A1]">
                            <Sparkles size={12} className="text-[#D4AF37]" />
                            {t.contactPage.subtitle}
                        </span>
                        <h1 className="font-luxury text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold uppercase text-white tracking-tight leading-[1.08] text-balance">
                            {t.contactPage.title} <span className="text-[#D4AF37]">.</span>
                        </h1>
                    </div>

                    <SectionPanel className="grid lg:grid-cols-2 gap-12 md:gap-20 !py-8 md:!py-16">
                        {/* Left: Contact Info */}
                        <div className="flex flex-col justify-between h-full gap-12">
                            <div>
                                <h2 className="font-luxury text-2xl sm:text-3xl font-bold uppercase text-white mb-6 tracking-tight">
                                    {t.contactPage.info.title}
                                </h2>
                                <p className="text-[#A39E93] font-sans-clean leading-relaxed text-base md:text-lg max-w-md">
                                    {t.contactPage.description}
                                </p>
                            </div>

                            <div className="space-y-8">
                                <div className="flex items-start gap-6 group">
                                    <div className="w-12 h-12 rounded-full border border-[#D4AF37]/30 flex items-center justify-center bg-[#0F0F14] group-hover:bg-[#D4AF37] group-hover:border-[#D4AF37] transition-colors duration-300 shrink-0">
                                        <Mail className="w-5 h-5 text-[#D4AF37] group-hover:text-black transition-colors" />
                                    </div>
                                    <div className="min-w-0">
                                        <span className="text-xs font-mono text-[#A39E93] tracking-widest uppercase block mb-1">{t.contactPage.info.email}</span>
                                        <a href="mailto:contact@paroledaine.com" className="text-lg sm:text-xl text-white font-bold hover:text-[#F4E3A1] transition-colors font-mono break-all">
                                            contact@paroledaine.com
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-6 group">
                                    <div className="w-12 h-12 rounded-full border border-[#D4AF37]/30 flex items-center justify-center bg-[#0F0F14] group-hover:bg-[#D4AF37] group-hover:border-[#D4AF37] transition-colors duration-300 shrink-0">
                                        <Phone className="w-5 h-5 text-[#D4AF37] group-hover:text-black transition-colors" />
                                    </div>
                                    <div>
                                        <span className="text-xs font-mono text-[#A39E93] tracking-widest uppercase block mb-1">{t.contactPage.info.phone}</span>
                                        <a href="tel:+22900000000" className="text-lg sm:text-xl text-white font-bold hover:text-[#F4E3A1] transition-colors font-mono">
                                            +229 00 00 00 00
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-6 group">
                                    <div className="w-12 h-12 rounded-full border border-[#D4AF37]/30 flex items-center justify-center bg-[#0F0F14] group-hover:bg-[#D4AF37] group-hover:border-[#D4AF37] transition-colors duration-300 shrink-0">
                                        <MapPin className="w-5 h-5 text-[#D4AF37] group-hover:text-black transition-colors" />
                                    </div>
                                    <div>
                                        <span className="text-xs font-mono text-[#A39E93] tracking-widest uppercase block mb-1">{t.contactPage.info.location}</span>
                                        <span className="text-lg sm:text-xl text-white font-bold block font-mono">
                                            Abomey-Calavi, Bénin
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right: Form */}
                        <div className="bg-[#0F0F14] rounded-3xl p-8 md:p-12 border border-[#D4AF37]/25 shadow-2xl">
                            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                <div className="space-y-2">
                                    <label className="text-xs font-mono text-[#A39E93] tracking-widest uppercase ml-1 block">
                                        {t.contactPage.form.name}
                                    </label>
                                    <input
                                        type="text"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] focus:bg-white/10 transition-all font-sans-clean text-sm"
                                        placeholder="John Doe"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-mono text-[#A39E93] tracking-widest uppercase ml-1 block">
                                        {t.contactPage.form.email}
                                    </label>
                                    <input
                                        type="email"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] focus:bg-white/10 transition-all font-sans-clean text-sm"
                                        placeholder="john@example.com"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-mono text-[#A39E93] tracking-widest uppercase ml-1 block">
                                        {t.contactPage.form.service}
                                    </label>
                                    <select
                                        className="w-full bg-[#14141A] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-[#D4AF37] transition-all font-sans-clean text-sm appearance-none cursor-pointer"
                                    >
                                        <option className="bg-[#070709]">Branding / Identité Visuelle</option>
                                        <option className="bg-[#070709]">Commandes Spéciales / Wholesale</option>
                                        <option className="bg-[#070709]">Web Design & Développement</option>
                                        <option className="bg-[#070709]">Autre demande</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-mono text-[#A39E93] tracking-widest uppercase ml-1 block">
                                        {t.contactPage.form.message}
                                    </label>
                                    <textarea
                                        rows={4}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] focus:bg-white/10 transition-all font-sans-clean text-sm resize-none"
                                        placeholder="Décrivez votre projet..."
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full group bg-gradient-to-r from-[#D4AF37] via-[#F4E3A1] to-[#D4AF37] text-black font-luxury font-bold uppercase tracking-[0.25em] py-5 rounded-xl hover:brightness-110 transition-all flex items-center justify-center gap-3 shadow-[0_0_25px_rgba(212,175,55,0.25)] min-h-[54px]"
                                >
                                    <span>{t.contactPage.form.submit}</span>
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </form>
                        </div>
                    </SectionPanel>
                </div>
            </main>
            <Footer />
        </div>
    );
}
