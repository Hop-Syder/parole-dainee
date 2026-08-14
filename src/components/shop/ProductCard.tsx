/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description Product Card Component with Constant 4:5 Ratio & Mobile-First Touch
 * @created 2026-02-14
 * 🌐 ceo.nexuspartners.xyz
 * 📧 daoudaabassichristian@gmail.com
 */

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Eye, Sparkles } from 'lucide-react';
import { Product } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { useLanguage } from '@/context/LanguageContext';
import Image from 'next/image';

interface ProductCardProps {
    product: Product;
    index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
    const { openProductDetail, addItem } = useCart();
    const { t } = useLanguage();

    const categoryLabel = product.category === 'T-Shirt'
        ? t.shopPage.categories.tshirt
        : t.shopPage.categories.cap;

    const handleQuickAdd = (e: React.MouseEvent) => {
        e.stopPropagation();
        addItem({ product });
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.04 }}
            onClick={() => openProductDetail(product)}
            className="group relative cursor-pointer flex flex-col"
        >
            {/* Image Container with strict 4:5 Aspect Ratio */}
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0a0a0a] rounded-2xl border border-white/10 transition-all duration-500 group-hover:border-white/30 group-hover:shadow-2xl">
                {/* Image */}
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />

                {/* Subtle Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-40 group-hover:opacity-60 transition-opacity duration-500" />

                {/* Top Badge */}
                {product.badge && (
                    <div className="absolute top-3 left-3 z-10">
                        <span className="px-2.5 py-1 bg-white text-black text-[9px] md:text-[10px] font-black tracking-widest uppercase rounded-sm shadow-xl flex items-center gap-1">
                            <Sparkles size={10} />
                            {product.badge}
                        </span>
                    </div>
                )}

                {/* Desktop Hover Action Buttons Overlay */}
                <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none group-hover:pointer-events-auto">
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            openProductDetail(product);
                        }}
                        className="w-11 h-11 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-black transition-all hover:scale-110 shadow-xl"
                        aria-label="Aperçu rapide"
                        title="Aperçu rapide"
                    >
                        <Eye size={18} />
                    </button>
                    <button
                        type="button"
                        onClick={handleQuickAdd}
                        className="w-11 h-11 rounded-full bg-white text-black flex items-center justify-center hover:bg-neutral-200 transition-all hover:scale-110 shadow-xl"
                        aria-label="Ajouter au panier"
                        title="Ajouter au panier"
                    >
                        <ShoppingBag size={18} />
                    </button>
                </div>

                {/* Mobile Quick Add Floating Button (Always visible on touch screens) */}
                <button
                    type="button"
                    onClick={handleQuickAdd}
                    className="md:hidden absolute bottom-3 right-3 w-10 h-10 bg-white text-black rounded-full flex items-center justify-center shadow-2xl active:scale-90 transition-transform z-10"
                    aria-label="Ajout rapide"
                >
                    <ShoppingBag size={16} />
                </button>
            </div>

            {/* Product Meta */}
            <div className="mt-3.5 flex flex-col gap-1 px-1">
                <span className="text-[10px] font-bold text-white/40 tracking-[0.25em] uppercase block">
                    {product.collection} • {categoryLabel}
                </span>

                <h3 className="text-sm md:text-base font-bold text-white group-hover:text-white/80 transition-colors uppercase leading-snug truncate">
                    {product.name}
                </h3>

                <div className="flex items-center justify-between mt-1">
                    <span className="text-base md:text-lg font-black font-mono text-white leading-none">
                        {product.price.toLocaleString('fr-FR')} <span className="text-[10px] font-normal text-white/50">FCFA</span>
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400/80 hidden sm:inline">
                        En stock
                    </span>
                </div>
            </div>
        </motion.div>
    );
}
