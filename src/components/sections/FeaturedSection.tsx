/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description Featured Collections & Quick Shop Showcase (Haute Couture Aesthetic & Anti-Overlap)
 * @created 2026-01-19
 * @updated 2026-08-14
 * 🌐 ceo.nexuspartners.xyz
 * 📧 daoudaabassichristian@gmail.com
 */

'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useCart } from '@/context/CartContext';
import { PRODUCTS } from '@/data/products';
import ProductCard from '@/components/shop/ProductCard';

export default function FeaturedSection() {
    const { t } = useLanguage();
    const { openProductDetail } = useCart();

    const collections = [
        {
            id: 1,
            name: t.featured.collections.cicatrice,
            collectionKey: 'CICATRICE',
            year: "2026",
            image: '/CICATRICE/TEE-CICATRICE-1.jpeg',
            tagline: "T-Shirts Heavyweight 240g/m²",
            price: "15 000 FCFA",
            featuredProductId: 101
        },
        {
            id: 2,
            name: t.featured.collections.gboya,
            collectionKey: 'GBOYA',
            year: "2026",
            image: '/GBOYA/TEE-GBOYA-1.jpeg',
            tagline: "Sérigraphie Héritage & Force",
            price: "15 000 FCFA",
            featuredProductId: 201
        },
        {
            id: 3,
            name: t.featured.collections.nickolo,
            collectionKey: 'NICKOLO',
            year: "2026",
            image: '/NICKOLO/CASQUETTE-NiCKOLO-10.jpeg',
            tagline: "Casquettes Broderie 3D",
            price: "10 000 FCFA",
            featuredProductId: 305
        },
        {
            id: 4,
            name: t.featured.collections.kitoko,
            collectionKey: 'KITOKO',
            year: "2026",
            image: '/KITOKO/CASQUETTE-KITOKO-3.jpeg',
            tagline: "Élégance Contemporaine",
            price: "10 000 FCFA",
            featuredProductId: 503
        },
        {
            id: 5,
            name: t.featured.collections.bolingo,
            collectionKey: 'BOLINGO',
            year: "2026",
            image: '/BOLINGO/CASQUETTE-BOLINGO-1.jpeg',
            tagline: "Capsule Collector Limitée",
            price: "10 000 FCFA",
            featuredProductId: 401
        },
    ];

    const showcaseProducts = PRODUCTS.slice(0, 4);

    return (
        <section id="collections" className="py-20 md:py-32 bg-[#070709] text-white overflow-hidden relative">
            {/* Background Ambient Glow */}
            <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-[150px] pointer-events-none" />

            <div className="container mx-auto">
                {/* Section Header (Anti-Overlap Flex Container) */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 md:mb-16">
                    <div className="max-w-2xl">
                        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#14141A] border border-[#D4AF37]/30 text-[10px] font-mono uppercase tracking-[0.25em] text-[#F4E3A1] mb-4">
                            <Sparkles size={12} className="text-[#D4AF37]" />
                            {t.featured.collectionPrefix} 2026
                        </span>
                        <h2 className="font-luxury text-3xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-white leading-[1.12] text-balance">
                            {t.featured.titlePart1} <span className="gold-gradient-text block sm:inline">{t.featured.titlePart2}</span>
                        </h2>
                        <p className="text-sm sm:text-base text-[#A39E93] font-sans-clean mt-4 leading-relaxed max-w-xl text-balance">
                            {t.featured.description}
                        </p>
                    </div>

                    <Link
                        href="/boutique"
                        className="inline-flex items-center gap-3 px-6 py-4 rounded-xl border border-[#D4AF37]/40 bg-[#0F0F14] text-white hover:bg-[#D4AF37] hover:text-black font-luxury text-xs uppercase tracking-[0.2em] font-bold transition-all duration-300 group shadow-lg"
                    >
                        <span>Voir tout le catalogue</span>
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                {/* Collections Bento Grid (Anti-Overlap heights & paddings) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-20 md:mb-28">
                    {/* Item 1 - Large Main Feature (CICATRICE) */}
                    <div className="lg:col-span-1">
                        <div
                            onClick={() => {
                                const prod = PRODUCTS.find(p => p.id === collections[0].featuredProductId);
                                if (prod) openProductDetail(prod);
                            }}
                            className="group relative h-[480px] md:h-[620px] rounded-2xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 cursor-pointer bg-[#0A0A0E] transition-all duration-500 shadow-2xl"
                        >
                            <Image
                                src={collections[0].image}
                                alt={collections[0].name}
                                fill
                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-108 filter brightness-90"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/40 to-transparent" />

                            <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-2 z-10">
                                <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#D4AF37] font-bold">
                                    Édition {collections[0].year}
                                </span>
                                <h3 className="font-luxury text-2xl md:text-3xl font-bold uppercase text-white tracking-tight leading-snug">
                                    {collections[0].name}
                                </h3>
                                <p className="text-xs text-[#A39E93] font-mono leading-normal">
                                    {collections[0].tagline} • <strong className="text-[#F4E3A1]">{collections[0].price}</strong>
                                </p>
                                <div className="mt-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D4AF37] group-hover:text-[#F4E3A1] transition-colors">
                                    <span>{t.featured.viewProducts}</span>
                                    <ArrowRight size={14} />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Middle Column - 2 Items (GBOYA & NICKOLO) */}
                    <div className="flex flex-col gap-6 md:gap-8">
                        {[collections[1], collections[2]].map((col) => (
                            <div
                                key={col.id}
                                onClick={() => {
                                    const prod = PRODUCTS.find(p => p.id === col.featuredProductId);
                                    if (prod) openProductDetail(prod);
                                }}
                                className="group relative h-[230px] md:h-[295px] rounded-2xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 cursor-pointer bg-[#0A0A0E] transition-all duration-500 shadow-xl"
                            >
                                <Image
                                    src={col.image}
                                    alt={col.name}
                                    fill
                                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-108 filter brightness-90"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/30 to-transparent" />

                                <div className="absolute bottom-5 left-5 right-5 flex flex-col gap-1 z-10">
                                    <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
                                        Collection {col.year}
                                    </span>
                                    <h3 className="font-luxury text-lg md:text-xl font-bold uppercase text-white leading-tight">
                                        {col.name}
                                    </h3>
                                    <p className="text-[11px] text-[#A39E93] font-mono leading-normal">
                                        {col.tagline} • <strong className="text-[#F4E3A1]">{col.price}</strong>
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Right Column - 2 Items (KITOKO & BOLINGO) */}
                    <div className="flex flex-col gap-6 md:gap-8">
                        {[collections[3], collections[4]].map((col) => (
                            <div
                                key={col.id}
                                onClick={() => {
                                    const prod = PRODUCTS.find(p => p.id === col.featuredProductId);
                                    if (prod) openProductDetail(prod);
                                }}
                                className="group relative h-[230px] md:h-[295px] rounded-2xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 cursor-pointer bg-[#0A0A0E] transition-all duration-500 shadow-xl"
                            >
                                <Image
                                    src={col.image}
                                    alt={col.name}
                                    fill
                                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-108 filter brightness-90"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/30 to-transparent" />

                                <div className="absolute bottom-5 left-5 right-5 flex flex-col gap-1 z-10">
                                    <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
                                        Collection {col.year}
                                    </span>
                                    <h3 className="font-luxury text-lg md:text-xl font-bold uppercase text-white leading-tight">
                                        {col.name}
                                    </h3>
                                    <p className="text-[11px] text-[#A39E93] font-mono leading-normal">
                                        {col.tagline} • <strong className="text-[#F4E3A1]">{col.price}</strong>
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Instant Shop / Bestsellers Showcase */}
                <div className="border-t border-[#D4AF37]/20 pt-16 md:pt-20">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10">
                        <div>
                            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#D4AF37] block mb-2 font-bold">
                                Sélection Immédiate
                            </span>
                            <h3 className="font-luxury text-2xl sm:text-4xl font-bold uppercase text-white tracking-tight">
                                Nouveautés & Bestsellers
                            </h3>
                        </div>
                        <Link
                            href="/boutique"
                            className="text-xs uppercase font-bold tracking-[0.2em] text-[#D4AF37] hover:text-[#F4E3A1] font-mono flex items-center gap-2 transition-colors"
                        >
                            <span>Explorer tout l&apos;e-shop</span>
                            <ArrowRight size={14} />
                        </Link>
                    </div>

                    {/* Responsive Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {showcaseProducts.map((product, index) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                index={index}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
