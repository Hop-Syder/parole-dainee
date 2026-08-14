/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description Detailed Product Modal & Sheet with Mobile Carousel & Sticky Bottom Action
 * @created 2026-02-14
 * 🌐 ceo.nexuspartners.xyz
 * 📧 daoudaabassichristian@gmail.com
 */

'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag, MessageSquare, Truck, Sparkles, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useLanguage } from '@/context/LanguageContext';
import { Product } from '@/data/products';
import Image from 'next/image';

function ProductDetailContent({
    product,
    onClose,
    onAddToCart
}: {
    product: Product;
    onClose: () => void;
    onAddToCart: (size: string, color: string, qty: number) => void;
}) {
    const { t } = useLanguage();

    const [selectedImageIndex, setSelectedImageIndex] = useState(0);
    const [selectedSize, setSelectedSize] = useState<string>(
        product.availableSizes[0] || 'Unique'
    );
    const [selectedColor, setSelectedColor] = useState<string>(
        product.availableColors[0]?.name || 'Standard'
    );
    const [quantity, setQuantity] = useState(1);

    const gallery = product.gallery && product.gallery.length > 0
        ? product.gallery
        : [product.image];

    const handleAddToCart = () => {
        onAddToCart(selectedSize, selectedColor, quantity);
    };

    const handleDirectWhatsApp = () => {
        const text = `Bonjour Parole d'Aîné, je souhaite commander immédiatement :\n\n` +
            `• *Produit :* ${product.name}\n` +
            `• *Collection :* ${product.collection} (${product.category})\n` +
            `• *Taille choisie :* ${selectedSize}\n` +
            `• *Couleur :* ${selectedColor}\n` +
            `• *Quantité :* ${quantity}\n` +
            `• *Montant Total :* ${(product.price * quantity).toLocaleString('fr-FR')} FCFA\n\n` +
            `Pouvez-vous me confirmer la disponibilité et les modalités de livraison ? Merci !`;
        const url = `https://wa.me/22940146337?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
    };

    const nextImage = () => {
        setSelectedImageIndex((prev) => (prev + 1) % gallery.length);
    };

    const prevImage = () => {
        setSelectedImageIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.96 }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="relative z-10 w-full max-w-5xl bg-[#090909] border border-white/10 rounded-t-3xl md:rounded-3xl shadow-2xl overflow-hidden my-auto h-full max-h-[96vh] md:max-h-[90vh] flex flex-col"
        >
            {/* Top Bar with Close Button */}
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-black/50 z-20">
                <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 bg-white/10 rounded-full text-[10px] font-mono uppercase tracking-widest text-white/70">
                        {product.collection}
                    </span>
                    <span className="text-xs text-white/40 font-mono">
                        • {product.category}
                    </span>
                </div>
                <button
                    onClick={onClose}
                    className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                    aria-label={t.productDetail.close}
                >
                    <X size={20} />
                </button>
            </div>

            {/* Scrollable Content (Gallery + Details) */}
            <div className="flex-1 overflow-y-auto pb-24 md:pb-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 md:p-8 items-start">
                    {/* Left: Gallery (6 cols on lg) */}
                    <div className="lg:col-span-6 space-y-4">
                        {/* Main Image Display with Mobile Swipe / Arrows */}
                        <div className="relative aspect-[4/5] bg-neutral-900 rounded-2xl overflow-hidden border border-white/10 group">
                            <Image
                                src={gallery[selectedImageIndex]}
                                alt={product.name}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                                priority
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />

                            {/* Badge */}
                            {product.badge && (
                                <div className="absolute top-4 left-4 z-10">
                                    <span className="px-3 py-1.5 bg-white text-black text-[10px] font-black tracking-widest uppercase rounded-sm shadow-xl flex items-center gap-1.5">
                                        <Sparkles size={12} />
                                        {product.badge}
                                    </span>
                                </div>
                            )}

                            {/* Gallery Arrows */}
                            {gallery.length > 1 && (
                                <>
                                    <button
                                        onClick={prevImage}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 border border-white/10 text-white flex items-center justify-center backdrop-blur-sm opacity-90 hover:opacity-100 hover:bg-black/90 transition-all"
                                        aria-label="Previous image"
                                    >
                                        <ChevronLeft size={20} />
                                    </button>
                                    <button
                                        onClick={nextImage}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 border border-white/10 text-white flex items-center justify-center backdrop-blur-sm opacity-90 hover:opacity-100 hover:bg-black/90 transition-all"
                                        aria-label="Next image"
                                    >
                                        <ChevronRight size={20} />
                                    </button>
                                </>
                            )}

                            {/* Mobile Pagination Dots */}
                            {gallery.length > 1 && (
                                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                                    {gallery.map((_, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setSelectedImageIndex(i)}
                                            className={`w-2 h-2 rounded-full transition-all ${selectedImageIndex === i ? 'bg-white w-5' : 'bg-white/40'
                                                }`}
                                            aria-label={`View image ${i + 1}`}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Desktop Thumbnail Strip */}
                        {gallery.length > 1 && (
                            <div className="hidden md:flex gap-3 overflow-x-auto pb-2">
                                {gallery.map((img, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setSelectedImageIndex(i)}
                                        className={`relative w-20 h-24 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${selectedImageIndex === i
                                            ? 'border-white scale-102 shadow-lg'
                                            : 'border-white/10 opacity-60 hover:opacity-100'
                                            }`}
                                    >
                                        <Image
                                            src={img}
                                            alt={`${product.name} thumbnail ${i + 1}`}
                                            fill
                                            className="object-cover"
                                            sizes="80px"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Right: Details & Options (6 cols on lg) */}
                    <div className="lg:col-span-6 space-y-6 text-white">
                        <div>
                            <h1 className="text-2xl md:text-4xl font-black uppercase tracking-tight text-white leading-tight mb-2">
                                {product.name}
                            </h1>
                            <div className="flex items-center gap-3">
                                <span className="text-3xl font-black font-mono text-white">
                                    {product.price.toLocaleString('fr-FR')} <span className="text-sm font-normal text-white/50">FCFA</span>
                                </span>
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono">
                                    <Truck size={13} />
                                    {t.productDetail.inStock}
                                </span>
                            </div>
                        </div>

                        <p className="text-sm text-white/70 font-sans leading-relaxed">
                            {product.description}
                        </p>

                        {/* Size Selector */}
                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <label className="text-xs font-bold uppercase tracking-widest text-white/60">
                                    {t.productDetail.selectSize}
                                </label>
                                <span className="text-xs text-white/40 font-mono">
                                    {selectedSize}
                                </span>
                            </div>
                            <div className="flex flex-wrap gap-2.5">
                                {product.availableSizes.map((size) => {
                                    const isSelected = selectedSize === size;
                                    return (
                                        <button
                                            key={size}
                                            type="button"
                                            onClick={() => setSelectedSize(size)}
                                            className={`min-h-[44px] px-5 py-2.5 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-all border ${isSelected
                                                ? 'bg-white text-black border-white shadow-xl scale-102 font-black'
                                                : 'bg-white/5 text-white/80 border-white/10 hover:border-white/30 hover:bg-white/10'
                                                }`}
                                        >
                                            {size}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Color / Tone Selector */}
                        {product.availableColors.length > 0 && (
                            <div className="space-y-3">
                                <div className="flex justify-between items-center">
                                    <label className="text-xs font-bold uppercase tracking-widest text-white/60">
                                        {t.productDetail.selectColor}
                                    </label>
                                    <span className="text-xs text-white/40 font-mono">
                                        {selectedColor}
                                    </span>
                                </div>
                                <div className="flex flex-wrap gap-3">
                                    {product.availableColors.map((col) => {
                                        const isSelected = selectedColor === col.name;
                                        return (
                                            <button
                                                key={col.name}
                                                type="button"
                                                onClick={() => setSelectedColor(col.name)}
                                                className={`min-h-[44px] flex items-center gap-2.5 px-4 py-2 rounded-xl text-xs font-mono border transition-all ${isSelected
                                                    ? 'border-white bg-white/15 shadow-md'
                                                    : 'border-white/10 bg-white/5 hover:border-white/30'
                                                    }`}
                                            >
                                                <span
                                                    className="w-4 h-4 rounded-full border border-white/30 flex items-center justify-center"
                                                    style={{ backgroundColor: col.hex }}
                                                >
                                                    {isSelected && <Check size={10} className={col.hex === '#f0f0f0' || col.hex === '#ffffff' || col.hex === '#fafafa' ? 'text-black' : 'text-white'} />}
                                                </span>
                                                <span className="text-white/90 font-medium">{col.name}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* Quantity Counter */}
                        <div className="space-y-3">
                            <label className="text-xs font-bold uppercase tracking-widest text-white/60 block">
                                {t.productDetail.quantity}
                            </label>
                            <div className="flex items-center gap-4">
                                <div className="flex items-center border border-white/20 rounded-xl overflow-hidden bg-white/5 min-h-[48px]">
                                    <button
                                        type="button"
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        className="w-12 h-12 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                                        aria-label="Decrease quantity"
                                    >
                                        <Minus size={16} />
                                    </button>
                                    <span className="w-12 text-center text-sm font-mono font-bold text-white">
                                        {quantity}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => setQuantity(quantity + 1)}
                                        className="w-12 h-12 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                                        aria-label="Increase quantity"
                                    >
                                        <Plus size={16} />
                                    </button>
                                </div>
                                <span className="text-xs text-white/40 font-mono">
                                    Sous-total : <strong className="text-white">{(product.price * quantity).toLocaleString('fr-FR')} FCFA</strong>
                                </span>
                            </div>
                        </div>

                        {/* Desktop Action Buttons */}
                        <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                            <button
                                type="button"
                                onClick={handleAddToCart}
                                className="min-h-[52px] bg-white text-black hover:bg-neutral-200 font-black uppercase tracking-widest text-xs py-4 px-6 rounded-xl transition-all flex items-center justify-center gap-2.5 shadow-xl active:scale-98"
                            >
                                <ShoppingBag size={18} />
                                <span>{t.productDetail.addToCart}</span>
                            </button>

                            <button
                                type="button"
                                onClick={handleDirectWhatsApp}
                                className="min-h-[52px] bg-emerald-500 text-black hover:bg-emerald-400 font-black uppercase tracking-widest text-xs py-4 px-6 rounded-xl transition-all flex items-center justify-center gap-2.5 shadow-xl active:scale-98"
                            >
                                <MessageSquare size={18} />
                                <span>Commander (WhatsApp)</span>
                            </button>
                        </div>

                        {/* Product Specifications & Quality */}
                        <div className="pt-4 border-t border-white/10 space-y-3">
                            <h4 className="text-xs font-bold uppercase tracking-widest text-white/80">
                                {t.productDetail.featuresTitle}
                            </h4>
                            <ul className="space-y-2 text-xs text-white/60 font-mono">
                                {product.features.map((feat, i) => (
                                    <li key={i} className="flex items-start gap-2">
                                        <span className="text-emerald-400">•</span>
                                        <span>{feat}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Size & Care Guide Note */}
                        <div className="p-4 rounded-xl bg-white/5 border border-white/5 text-xs text-white/50 font-mono space-y-1">
                            <span className="font-bold text-white/80 block">{t.productDetail.guideTitle}</span>
                            <p>{t.productDetail.guideBody}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Sticky Bottom Action Bar (Ensures 100% Touch Ergonomics) */}
            <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 p-4 bg-black/95 backdrop-blur-xl border-t border-white/15 flex items-center justify-between gap-3 shadow-2xl">
                <div className="flex flex-col">
                    <span className="text-[10px] text-white/40 uppercase font-mono">Prix total</span>
                    <span className="text-lg font-black font-mono text-white leading-none">
                        {(product.price * quantity).toLocaleString('fr-FR')} <span className="text-[10px] text-white/50">FCFA</span>
                    </span>
                </div>

                <div className="flex gap-2">
                    <button
                        type="button"
                        onClick={handleAddToCart}
                        className="min-h-[48px] px-4 bg-white text-black font-black uppercase tracking-wider text-[11px] rounded-xl flex items-center justify-center gap-2 active:scale-95 shadow-xl"
                    >
                        <ShoppingBag size={16} />
                        <span>Ajouter</span>
                    </button>
                    <button
                        type="button"
                        onClick={handleDirectWhatsApp}
                        className="min-h-[48px] px-4 bg-emerald-500 text-black font-black uppercase tracking-wider text-[11px] rounded-xl flex items-center justify-center gap-2 active:scale-95 shadow-xl"
                        aria-label="Commander sur WhatsApp"
                    >
                        <MessageSquare size={16} />
                    </button>
                </div>
            </div>
        </motion.div>
    );
}

export default function ProductDetailModal() {
    const { selectedProduct, closeProductDetail, addItem } = useCart();

    // Prevent body scroll
    useEffect(() => {
        if (selectedProduct) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [selectedProduct]);

    if (!selectedProduct) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[105] flex items-center justify-center p-0 md:p-6 overflow-y-auto">
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={closeProductDetail}
                    className="fixed inset-0 bg-black/85 backdrop-blur-md"
                />

                {/* Key forces fresh initial state when changing products */}
                <ProductDetailContent
                    key={selectedProduct.id}
                    product={selectedProduct}
                    onClose={closeProductDetail}
                    onAddToCart={(size, color, quantity) => {
                        addItem({
                            product: selectedProduct,
                            size,
                            color,
                            quantity
                        });
                        closeProductDetail();
                    }}
                />
            </div>
        </AnimatePresence>
    );
}
