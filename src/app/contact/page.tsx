/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description Contact Page Redesign - Parole d'Aîné
 * @created 2026-01-29
 * @updated 2026-01-29
 * 🌐 ceo.nexuspartners.xyz
 * 📧 daoudaabassichristian@gmail.com
 */

'use client';

import { useLanguage } from '@/context/LanguageContext';
import SectionPanel from '@/components/ui/SectionPanel';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CustomCursor from '@/components/ui/CustomCursor';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

export default function Contact() {
    const { t } = useLanguage();

    return (
        <div className="bg-[#050505] min-h-screen">
            <CustomCursor />
            <Header />

            <main className="pt-32 pb-24 px-4 md:px-8">
                <div className="container mx-auto">

                    {/* Intro Text */}
                    <div className="text-center mb-16 md:mb-24">
                        <span className="inline-block px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs font-black tracking-[0.3em] uppercase mb-8 text-white/60 backdrop-blur-sm">
                            {t.contactPage.subtitle}
                        </span>
                        <h1 className="text-5xl md:text-8xl font-black uppercase text-white tracking-tighter leading-[0.9]">
                            {t.contactPage.title}
                        </h1>
                    </div>

                    <SectionPanel className="grid lg:grid-cols-2 gap-12 md:gap-20 !py-12 md:!py-24">
                        {/* Left: Contact Info */}
                        <div className="flex flex-col justify-between h-full gap-12">
                            <div>
                                <h2 className="text-3xl font-black uppercase text-white mb-8 tracking-tighter">
                                    {t.contactPage.info.title}
                                </h2>
                                <p className="text-white/60 font-mono leading-relaxed text-lg max-w-md">
                                    {t.contactPage.description}
                                </p>
                            </div>

                            <div className="space-y-8">
                                <div className="flex items-start gap-6 group">
                                    <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-white/5 group-hover:bg-white text-black transition-colors duration-300">
                                        <Mail className="w-5 h-5 text-white group-hover:text-black transition-colors" />
                                    </div>
                                    <div>
                                        <span className="text-xs font-mono text-white/40 tracking-widest uppercase block mb-1">{t.contactPage.info.email}</span>
                                        <a href="mailto:contact@paroledaine.com" className="text-xl text-white font-bold hover:underline decoration-white/30 underline-offset-4">
                                            contact@paroledaine.com
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-6 group">
                                    <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-white/5 group-hover:bg-white text-black transition-colors duration-300">
                                        <Phone className="w-5 h-5 text-white group-hover:text-black transition-colors" />
                                    </div>
                                    <div>
                                        <span className="text-xs font-mono text-white/40 tracking-widest uppercase block mb-1">{t.contactPage.info.phone}</span>
                                        <a href="tel:+22900000000" className="text-xl text-white font-bold hover:underline decoration-white/30 underline-offset-4">
                                            +229 00 00 00 00
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-6 group">
                                    <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-white/5 group-hover:bg-white text-black transition-colors duration-300">
                                        <MapPin className="w-5 h-5 text-white group-hover:text-black transition-colors" />
                                    </div>
                                    <div>
                                        <span className="text-xs font-mono text-white/40 tracking-widest uppercase block mb-1">{t.contactPage.info.location}</span>
                                        <span className="text-xl text-white font-bold block">
                                            Abomey-Calavi, Bénin
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right: Form */}
                        <div className="bg-white/5 rounded-3xl p-8 md:p-12 border border-white/5 backdrop-blur-sm">
                            <form className="space-y-8">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-white/40 tracking-widest uppercase ml-1 block">
                                        {t.contactPage.form.name}
                                    </label>
                                    <input
                                        type="text"
                                        className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-white/20 focus:outline-none focus:border-white/40 focus:bg-black/40 transition-all font-mono"
                                        placeholder="John Doe"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-white/40 tracking-widest uppercase ml-1 block">
                                        {t.contactPage.form.email}
                                    </label>
                                    <input
                                        type="email"
                                        className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-white/20 focus:outline-none focus:border-white/40 focus:bg-black/40 transition-all font-mono"
                                        placeholder="john@example.com"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-white/40 tracking-widest uppercase ml-1 block">
                                        {t.contactPage.form.service}
                                    </label>
                                    <select
                                        className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-white/20 focus:outline-none focus:border-white/40 focus:bg-black/40 transition-all font-mono appearance-none"
                                    >
                                        <option className="bg-black">Branding / Identité</option>
                                        <option className="bg-black">Web Design</option>
                                        <option className="bg-black">Autre</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-white/40 tracking-widest uppercase ml-1 block">
                                        {t.contactPage.form.message}
                                    </label>
                                    <textarea
                                        rows={4}
                                        className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-white/20 focus:outline-none focus:border-white/40 focus:bg-black/40 transition-all font-mono resize-none"
                                        placeholder="..."
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full group bg-white text-black font-black uppercase tracking-widest py-5 rounded-xl hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2"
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
