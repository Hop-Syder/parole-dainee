/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description Official Boutique Page - 100% Mobile-First Responsive E-Commerce
 * @created 2026-01-16
 * @updated 2026-02-14
 * 🌐 ceo.nexuspartners.xyz
 * 📧 daoudaabassichristian@gmail.com
 */

'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import ProductCard from '@/components/shop/ProductCard';
import { PRODUCTS, COLLECTIONS_LIST } from '@/data/products';
import { useLanguage } from '@/context/LanguageContext';
import { Search, ArrowRight, RotateCcw, Sparkles, SlidersHorizontal, Check } from 'lucide-react';
import Link from 'next/link';

type SortOption = 'featured' | 'price-asc' | 'price-desc';
type CategoryFilter = 'ALL' | 'T-Shirt' | 'Casquette';

export default function BoutiquePage() {
    const { t } = useLanguage();

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCollection, setSelectedCollection] = useState('TOUT');
    const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('ALL');
    const [sortBy, setSortBy] = useState<SortOption>('featured');

    // Filter and Sort Logic
    const filteredProducts = useMemo(() => {
        return PRODUCTS.filter((product) => {
            // Search Query Filter
            if (searchQuery.trim()) {
                const query = searchQuery.toLowerCase().trim();
                const matchName = product.name.toLowerCase().includes(query);
                const matchCollection = product.collection.toLowerCase().includes(query);
                const matchCategory = product.category.toLowerCase().includes(query);
                const matchDesc = product.description.toLowerCase().includes(query);
                if (!matchName && !matchCollection && !matchCategory && !matchDesc) {
                    return false;
                }
            }

            // Collection Filter
            if (selectedCollection !== 'TOUT' && product.collection !== selectedCollection) {
                return false;
            }

            // Category Filter
            if (selectedCategory !== 'ALL' && product.category !== selectedCategory) {
                return false;
            }

            return true;
        }).sort((a, b) => {
            if (sortBy === 'price-asc') {
                return a.price - b.price;
            }
            if (sortBy === 'price-desc') {
                return b.price - a.price;
            }
            // Featured / default sorting
            return (b.badge ? 1 : 0) - (a.badge ? 1 : 0);
        });
    }, [searchQuery, selectedCollection, selectedCategory, sortBy]);

    const activeFiltersCount = (selectedCollection !== 'TOUT' ? 1 : 0) + (selectedCategory !== 'ALL' ? 1 : 0) + (searchQuery ? 1 : 0);

    const resetFilters = () => {
        setSearchQuery('');
        setSelectedCollection('TOUT');
        setSelectedCategory('ALL');
        setSortBy('featured');
    };

    return (
        <div className="min-h-screen bg-[#050505] text-white selection:bg-white selection:text-black">
            <Header />

            <main className="pt-28 sm:pt-32 md:pt-36 pb-24">
                {/* Hero Header Section */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 md:mb-14">
                    <div className="max-w-3xl">
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="flex items-center gap-2 mb-3"
                        >
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            <span className="text-[11px] font-mono tracking-[0.3em] uppercase text-emerald-400 font-bold">
                                {t.shopPage.promoTitle}
                            </span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white leading-none mb-4"
                        >
                            {t.shopPage.title} <span className="text-white/20">.</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-sm md:text-base text-white/60 font-sans leading-relaxed"
                        >
                            Explorez l&apos;ensemble de nos pièces streetwear haute précision : T-shirts lourds 240g/m² et casquettes premium brodées, créés et façonnés avec soin au Bénin.
                        </motion.p>
                    </div>
                </div>

                {/* 3-LINE STRUCTURED FILTER & SEARCH TOOLBAR */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
                    <div className="bg-[#0c0c0c] border border-white/10 rounded-2xl p-5 md:p-6 shadow-2xl flex flex-col gap-5">
                        
                        {/* LIGNE 1 : Barre de Recherche + Sélecteur de Tri */}
                        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 md:gap-4 pb-4 border-b border-white/5">
                            {/* Search Bar */}
                            <div className="relative flex-1">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none flex items-center">
                                    <Search size={18} />
                                </div>
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder={t.shopPage.searchPlaceholder}
                                    className="w-full min-h-[48px] bg-white/5 border border-white/15 rounded-xl pl-11 pr-24 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-white focus:bg-white/10 transition-all font-sans"
                                />
                                {searchQuery && (
                                    <button
                                        type="button"
                                        onClick={() => setSearchQuery('')}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-white/50 hover:text-white font-mono px-2.5 py-1 rounded-md bg-white/10 transition-colors"
                                    >
                                        Effacer
                                    </button>
                                )}
                            </div>

                            {/* Sorting Dropdown + Reset Button */}
                            <div className="flex items-center gap-3 justify-between md:justify-end">
                                <div className="flex items-center gap-2.5 flex-1 md:flex-initial">
                                    <label htmlFor="sort-select" className="text-xs font-mono text-white/40 uppercase whitespace-nowrap hidden sm:inline">
                                        {t.shopPage.sortBy} :
                                    </label>
                                    <select
                                        id="sort-select"
                                        value={sortBy}
                                        onChange={(e) => setSortBy(e.target.value as SortOption)}
                                        className="w-full md:w-auto min-h-[48px] bg-[#141414] border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white uppercase font-mono tracking-wider focus:outline-none focus:border-white transition-all cursor-pointer"
                                    >
                                        <option value="featured">{t.shopPage.sortDefault}</option>
                                        <option value="price-asc">{t.shopPage.sortPriceAsc}</option>
                                        <option value="price-desc">{t.shopPage.sortPriceDesc}</option>
                                    </select>
                                </div>

                                {activeFiltersCount > 0 && (
                                    <button
                                        type="button"
                                        onClick={resetFilters}
                                        className="min-h-[48px] px-3.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white hover:text-black text-white text-xs font-mono flex items-center gap-1.5 transition-all"
                                        title="Réinitialiser tous les filtres"
                                    >
                                        <RotateCcw size={14} />
                                        <span className="hidden sm:inline">Réinitialiser ({activeFiltersCount})</span>
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* LIGNE 2 : Filtres de Catégories */}
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 pb-4 border-b border-white/5">
                            <span className="text-[11px] font-mono uppercase tracking-widest text-white/40 min-w-[100px] flex items-center gap-1.5">
                                <SlidersHorizontal size={13} className="text-white/40" />
                                Catégorie :
                            </span>
                            <div className="flex flex-wrap items-center gap-2">
                                {([
                                    { id: 'ALL', label: t.shopPage.allCategories },
                                    { id: 'T-Shirt', label: 'T-Shirts (240g/m²)' },
                                    { id: 'Casquette', label: 'Casquettes Brodées' }
                                ] as const).map((cat) => {
                                    const isSelected = selectedCategory === cat.id;
                                    return (
                                        <button
                                            key={cat.id}
                                            type="button"
                                            onClick={() => setSelectedCategory(cat.id)}
                                            className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border whitespace-nowrap flex items-center gap-2 ${isSelected
                                                ? 'bg-white text-black border-white font-black shadow-lg scale-102'
                                                : 'bg-white/5 text-white/70 border-white/10 hover:border-white/30 hover:bg-white/10'
                                                }`}
                                        >
                                            {isSelected && <Check size={12} strokeWidth={3} className="text-black" />}
                                            <span>{cat.label}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* LIGNE 3 : Filtres de Collections */}
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                            <span className="text-[11px] font-mono uppercase tracking-widest text-white/40 min-w-[100px] flex items-center gap-1.5">
                                <Sparkles size={13} className="text-white/40" />
                                Collection :
                            </span>
                            <div className="flex flex-wrap items-center gap-2">
                                {COLLECTIONS_LIST.map((col) => {
                                    const isSelected = selectedCollection === col.id;
                                    return (
                                        <button
                                            key={col.id}
                                            type="button"
                                            onClick={() => setSelectedCollection(col.id)}
                                            className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-mono uppercase tracking-widest transition-all border whitespace-nowrap flex items-center gap-1.5 ${isSelected
                                                ? 'bg-emerald-400 text-black border-emerald-400 font-black shadow-lg scale-102'
                                                : 'bg-white/5 text-white/60 border-white/10 hover:border-white/30 hover:text-white'
                                                }`}
                                        >
                                            {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-black" />}
                                            <span>{col.id === 'TOUT' ? t.shopPage.filters.all : col.id}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                    </div>
                </div>

                {/* Results Count & Status Bar */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 flex justify-between items-center text-xs font-mono text-white/40">
                    <span>
                        Affichage de <strong className="text-white font-bold">{filteredProducts.length}</strong> article{filteredProducts.length > 1 ? 's' : ''}
                    </span>
                    {selectedCollection !== 'TOUT' && (
                        <span className="text-emerald-400 uppercase font-bold">
                            Collection : {selectedCollection}
                        </span>
                    )}
                </div>

                {/* Responsive Products Grid (Mobile 1 or 2 cols, Tablet 2-3 cols, Desktop 3-4 cols) */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {filteredProducts.length === 0 ? (
                        <div className="py-20 text-center border border-white/10 rounded-2xl bg-white/5 p-8 max-w-lg mx-auto">
                            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4 text-white/40">
                                <Search size={28} />
                            </div>
                            <h3 className="text-xl font-bold uppercase text-white mb-2">
                                {t.shopPage.empty}
                            </h3>
                            <p className="text-xs text-white/50 mb-6 max-w-xs mx-auto">
                                Aucun article ne correspond à votre recherche ou à la sélection active.
                            </p>
                            <button
                                type="button"
                                onClick={resetFilters}
                                className="px-6 py-3.5 bg-white text-black font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-neutral-200 transition-colors inline-flex items-center gap-2"
                            >
                                <RotateCcw size={14} />
                                <span>{t.shopPage.emptyCta}</span>
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
                            {filteredProducts.map((product, index) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    index={index}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* Studio Graphique Promo Section */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
                    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-[#0d0d0d] via-[#141414] to-[#0d0d0d] p-8 md:p-14 shadow-2xl">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />
                        <div className="max-w-2xl relative z-10 space-y-4">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-full text-[10px] font-mono uppercase tracking-widest text-white/80">
                                <Sparkles size={12} />
                                {t.shopPage.studioBadge}
                            </span>
                            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight">
                                {t.shopPage.studioTitlePart1} <br />
                                <span className="text-white/40">{t.shopPage.studioTitlePart2}</span>
                            </h2>
                            <p className="text-sm md:text-base text-white/60 font-sans leading-relaxed">
                                {t.shopPage.studioDesc}
                            </p>
                            <div className="pt-2">
                                <Link
                                    href="/design"
                                    className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black font-black text-xs uppercase tracking-widest rounded-xl hover:bg-neutral-200 transition-all shadow-xl min-h-[48px]"
                                >
                                    <span>{t.shopPage.studioCta}</span>
                                    <ArrowRight size={16} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
            <WhatsAppButton />
        </div>
    );
}
