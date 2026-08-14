/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description Featured Collections & Quick Shop Showcase
 * @created 2026-01-19
 * @updated 2026-02-14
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

    // Pick top bestseller / new products for quick home shop
    const showcaseProducts = PRODUCTS.slice(0, 4);

    return (
        <section id="collections" className="py-24 md:py-32 bg-[#050505] text-white">
            <div className="container mx-auto px-4 sm:px-6">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
                    <div className="max-w-xl">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[10px] font-mono uppercase tracking-widest text-white/70 mb-3">
                            <Sparkles size={12} className="text-emerald-400" />
                            {t.featured.collectionPrefix} 2026
                        </span>
                        <h2 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white leading-tight">
                            {t.featured.titlePart1} <span className="text-white/30">{t.featured.titlePart2}</span>
                        </h2>
                        <p className="text-sm sm:text-base text-white/60 font-sans mt-3 leading-relaxed">
                            {t.featured.description}
                        </p>
                    </div>

                    <Link
                        href="/boutique"
                        className="inline-flex items-center gap-3 px-6 py-3.5 rounded-xl border border-white/20 text-white hover:bg-white hover:text-black font-black text-xs uppercase tracking-widest transition-all group"
                    >
                        <span>Voir tout le catalogue</span>
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                {/* Collections Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-24">
                    {/* Item 1 - Large Feature (CICATRICE) */}
                    <div className="lg:col-span-1">
                        <div
                            onClick={() => {
                                const prod = PRODUCTS.find(p => p.id === collections[0].featuredProductId);
                                if (prod) openProductDetail(prod);
                            }}
                            className="group relative h-[450px] md:h-[600px] rounded-2xl overflow-hidden border border-white/10 cursor-pointer bg-neutral-900"
                        >
                            <Image
                                src={collections[0].image}
                                alt={collections[0].name}
                                fill
                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                            <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-2">
                                <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-emerald-400 font-bold">
                                    Édition {collections[0].year}
                                </span>
                                <h3 className="text-2xl md:text-3xl font-black uppercase text-white tracking-tight">
                                    {collections[0].name}
                                </h3>
                                <p className="text-xs text-white/60 font-mono">
                                    {collections[0].tagline} • <strong className="text-white">{collections[0].price}</strong>
                                </p>
                                <div className="mt-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white group-hover:text-emerald-400 transition-colors">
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
                                className="group relative h-[215px] md:h-[285px] rounded-2xl overflow-hidden border border-white/10 cursor-pointer bg-neutral-900"
                            >
                                <Image
                                    src={col.image}
                                    alt={col.name}
                                    fill
                                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                                <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-1">
                                    <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-emerald-400 font-bold">
                                        Collection {col.year}
                                    </span>
                                    <h3 className="text-lg md:text-xl font-black uppercase text-white">
                                        {col.name}
                                    </h3>
                                    <p className="text-[11px] text-white/60 font-mono">
                                        {col.tagline} • <strong className="text-white">{col.price}</strong>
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
                                className="group relative h-[215px] md:h-[285px] rounded-2xl overflow-hidden border border-white/10 cursor-pointer bg-neutral-900"
                            >
                                <Image
                                    src={col.image}
                                    alt={col.name}
                                    fill
                                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                                <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-1">
                                    <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-emerald-400 font-bold">
                                        Collection {col.year}
                                    </span>
                                    <h3 className="text-lg md:text-xl font-black uppercase text-white">
                                        {col.name}
                                    </h3>
                                    <p className="text-[11px] text-white/60 font-mono">
                                        {col.tagline} • <strong className="text-white">{col.price}</strong>
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Instant Shop / Best-sellers Showcase */}
                <div className="border-t border-white/10 pt-20">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10">
                        <div>
                            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/40 block mb-1">
                                Sélection Immédiate
                            </span>
                            <h3 className="text-2xl sm:text-4xl font-black uppercase text-white tracking-tight">
                                Nouveautés & Bestsellers
                            </h3>
                        </div>
                        <Link
                            href="/boutique"
                            className="text-xs uppercase font-bold tracking-widest text-emerald-400 hover:text-emerald-300 font-mono flex items-center gap-2"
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
