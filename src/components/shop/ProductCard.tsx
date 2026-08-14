/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description Product Card Component with Haute Couture Styling & Anti-Overlap Protection
 * @created 2026-02-14
 * @updated 2026-08-14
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
            className="group relative cursor-pointer flex flex-col min-w-0"
        >
            {/* Image Container with strict 4:5 Aspect Ratio */}
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0A0A0E] rounded-2xl border border-white/10 transition-all duration-500 group-hover:border-[#D4AF37]/50 group-hover:shadow-[0_10px_30px_rgba(212,175,55,0.15)]">
                {/* Product Image */}
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-108 filter brightness-95"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />

                {/* Gradient Overlay for Depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-black/20 opacity-60 group-hover:opacity-40 transition-opacity duration-500" />

                {/* Top Badge */}
                {product.badge && (
                    <div className="absolute top-3 left-3 z-10">
                        <span className="px-2.5 py-1 bg-[#D4AF37] text-black text-[9px] md:text-[10px] font-black tracking-widest uppercase rounded-md shadow-xl flex items-center gap-1">
                            <Sparkles size={10} />
                            {product.badge}
                        </span>
                    </div>
                )}

                {/* Desktop Hover Action Overlay */}
                <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none group-hover:pointer-events-auto">
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            openProductDetail(product);
                        }}
                        className="w-11 h-11 rounded-full bg-[#070709]/85 backdrop-blur-md border border-[#D4AF37]/40 text-white flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition-all hover:scale-110 shadow-2xl"
                        aria-label="Aperçu rapide"
                        title="Aperçu rapide"
                    >
                        <Eye size={18} />
                    </button>
                    <button
                        type="button"
                        onClick={handleQuickAdd}
                        className="w-11 h-11 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F4E3A1] text-black flex items-center justify-center hover:brightness-110 transition-all hover:scale-110 shadow-2xl"
                        aria-label="Ajouter au panier"
                        title="Ajouter au panier"
                    >
                        <ShoppingBag size={18} />
                    </button>
                </div>

                {/* Mobile Quick Add Floating Button */}
                <button
                    type="button"
                    onClick={handleQuickAdd}
                    className="md:hidden absolute bottom-3 right-3 w-10 h-10 bg-[#D4AF37] text-black rounded-full flex items-center justify-center shadow-2xl active:scale-90 transition-transform z-10"
                    aria-label="Ajout rapide"
                >
                    <ShoppingBag size={16} />
                </button>
            </div>

            {/* Product Meta (Strict spacing prevents text overlap) */}
            <div className="mt-3.5 flex flex-col gap-1.5 px-1 min-w-0">
                <span className="text-[10px] font-mono font-medium text-[#A39E93] tracking-[0.2em] uppercase truncate">
                    {product.collection} • {categoryLabel}
                </span>

                <h3 className="font-luxury text-sm sm:text-base font-bold text-white group-hover:text-[#F4E3A1] transition-colors uppercase leading-snug line-clamp-2 min-h-[2.75rem]">
                    {product.name}
                </h3>

                <div className="flex items-center justify-between mt-0.5 gap-2">
                    <span className="text-base sm:text-lg font-bold font-mono text-[#F4E3A1] leading-none">
                        {product.price.toLocaleString('fr-FR')} <span className="text-[10px] font-normal text-[#A39E93]">FCFA</span>
                    </span>
                    <span className="text-[9px] font-mono text-[#D4AF37]/80 uppercase tracking-wider hidden sm:inline">
                        Édition Limitée
                    </span>
                </div>
            </div>
        </motion.div>
    );
}
