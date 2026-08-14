/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description Sliding Cart Drawer Component with Mobile-First Experience
 * @created 2026-02-14
 * 🌐 ceo.nexuspartners.xyz
 * 📧 daoudaabassichristian@gmail.com
 */

'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useLanguage } from '@/context/LanguageContext';
import Image from 'next/image';
import Link from 'next/link';

export default function CartDrawer() {
    const {
        items,
        totalCount,
        totalPrice,
        isCartOpen,
        closeCart,
        openCheckout,
        updateQuantity,
        removeItem
    } = useCart();
    const { t } = useLanguage();

    // Prevent body scroll when drawer is open
    useEffect(() => {
        if (isCartOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isCartOpen]);

    return (
        <AnimatePresence>
            {isCartOpen && (
                <div className="fixed inset-0 z-[var(--layer-overlay)] flex justify-end">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        onClick={closeCart}
                        className="fixed inset-0 bg-black/80 backdrop-blur-md"
                        aria-hidden="true"
                    />

                    {/* Drawer Panel */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 28, stiffness: 260 }}
                        className="relative z-10 w-full max-w-md md:max-w-lg h-full bg-[#080808] border-l border-white/10 flex flex-col shadow-2xl text-white overflow-hidden"
                    >
                        {/* Header */}
                        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between bg-black/60 backdrop-blur-sm">
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center border border-white/10">
                                    <ShoppingBag size={18} className="text-white" />
                                </div>
                                <div>
                                    <h2 className="text-lg font-black uppercase tracking-wider text-white">
                                        {t.cart.title}
                                    </h2>
                                    <span className="text-xs text-white/50 font-mono">
                                        {totalCount} {totalCount > 1 ? t.cart.itemsCount : t.cart.itemCountSingle}
                                    </span>
                                </div>
                            </div>
                            <button
                                onClick={closeCart}
                                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                                aria-label="Close cart"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Items List */}
                        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 divide-y divide-white/5">
                            {items.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center py-16 px-4">
                                    <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-white/40">
                                        <ShoppingBag size={36} strokeWidth={1.2} />
                                    </div>
                                    <h3 className="text-xl font-bold uppercase tracking-tight text-white mb-2">
                                        {t.cart.emptyTitle}
                                    </h3>
                                    <p className="text-sm text-white/50 max-w-xs mb-8 leading-relaxed">
                                        {t.cart.emptySubtitle}
                                    </p>
                                    <Link
                                        href="/boutique"
                                        onClick={closeCart}
                                        className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-black font-black text-xs uppercase tracking-widest rounded-xl hover:bg-neutral-200 active:scale-95 transition-all shadow-xl min-h-[44px]"
                                    >
                                        <span>{t.cart.exploreBtn}</span>
                                        <ArrowRight size={16} />
                                    </Link>
                                </div>
                            ) : (
                                items.map((item) => (
                                    <div key={item.id} className="pt-4 first:pt-0 flex gap-4 items-center">
                                        {/* Product Thumbnail */}
                                        <div className="relative w-20 h-24 flex-shrink-0 bg-neutral-900 rounded-xl overflow-hidden border border-white/10">
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                fill
                                                className="object-cover"
                                                sizes="80px"
                                            />
                                        </div>

                                        {/* Details */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-start gap-2">
                                                <h4 className="text-sm font-bold text-white uppercase truncate tracking-tight">
                                                    {item.name}
                                                </h4>
                                                <button
                                                    onClick={() => removeItem(item.id)}
                                                    className="text-white/30 hover:text-red-400 transition-colors p-1"
                                                    aria-label={t.cart.remove}
                                                    title={t.cart.remove}
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>

                                            {/* Chosen Variants */}
                                            <div className="flex flex-wrap gap-2 mt-1 mb-2">
                                                <span className="inline-block px-2 py-0.5 bg-white/10 rounded text-[10px] font-mono text-white/70 uppercase">
                                                    {t.cart.size}: {item.size}
                                                </span>
                                                <span className="inline-block px-2 py-0.5 bg-white/10 rounded text-[10px] font-mono text-white/70">
                                                    {item.color}
                                                </span>
                                            </div>

                                            {/* Quantity & Unit Price */}
                                            <div className="flex items-center justify-between mt-3">
                                                {/* Stepper */}
                                                <div className="flex items-center border border-white/20 rounded-lg overflow-hidden bg-black/40">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, -1)}
                                                        className="w-8 h-8 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors active:scale-95 min-w-[32px] min-h-[32px]"
                                                        aria-label="Decrease quantity"
                                                    >
                                                        <Minus size={13} />
                                                    </button>
                                                    <span className="w-8 text-center text-xs font-mono font-bold text-white">
                                                        {item.quantity}
                                                    </span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, 1)}
                                                        className="w-8 h-8 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors active:scale-95 min-w-[32px] min-h-[32px]"
                                                        aria-label="Increase quantity"
                                                    >
                                                        <Plus size={13} />
                                                    </button>
                                                </div>

                                                {/* Line total */}
                                                <span className="text-sm font-black text-white font-mono">
                                                    {(item.price * item.quantity).toLocaleString('fr-FR')} <span className="text-[10px] text-white/50">FCFA</span>
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Footer & Actions */}
                        {items.length > 0 && (
                            <div className="p-6 border-t border-white/10 bg-black/80 backdrop-blur-xl space-y-4">
                                {/* Subtotal & Delivery Notes */}
                                <div className="space-y-2">
                                    <div className="flex justify-between items-baseline text-white">
                                        <span className="text-xs uppercase tracking-widest text-white/60 font-bold">
                                            {t.cart.subtotal}
                                        </span>
                                        <span className="text-2xl font-black font-mono">
                                            {totalPrice.toLocaleString('fr-FR')} <span className="text-sm text-white/50 font-normal">FCFA</span>
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2 text-[11px] text-emerald-400/90 font-mono">
                                        <ShieldCheck size={14} />
                                        <span>{t.cart.shippingNote}</span>
                                    </div>
                                </div>

                                {/* Checkout Button */}
                                <button
                                    onClick={openCheckout}
                                    className="w-full min-h-[52px] bg-white text-black font-black uppercase tracking-widest text-xs py-4 px-6 rounded-xl hover:bg-neutral-200 active:scale-98 transition-all flex items-center justify-center gap-3 shadow-2xl"
                                >
                                    <span>{t.cart.checkoutBtn}</span>
                                    <ArrowRight size={18} />
                                </button>
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
