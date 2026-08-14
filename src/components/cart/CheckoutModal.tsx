/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description Checkout Modal & WhatsApp Order Generator
 * @created 2026-02-14
 * 🌐 ceo.nexuspartners.xyz
 * 📧 daoudaabassichristian@gmail.com
 */

'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, MessageSquare, ArrowRight, ShieldCheck, MapPin, Phone, User, CreditCard } from 'lucide-react';
import { useCart, CheckoutFormData } from '@/context/CartContext';
import { useLanguage } from '@/context/LanguageContext';

export default function CheckoutModal() {
    const {
        items,
        totalCount,
        totalPrice,
        isCheckoutOpen,
        closeCheckout,
        clearCart,
        generateWhatsAppLink
    } = useCart();
    const { t } = useLanguage();

    const [formData, setFormData] = useState<CheckoutFormData>({
        fullName: '',
        phone: '',
        city: 'Abomey-Calavi',
        district: '',
        paymentMethod: 'MTN Mobile Money',
        notes: ''
    });

    const [isSubmitted, setIsSubmitted] = useState(false);
    const [whatsAppLink, setWhatsAppLink] = useState('');
    const [lastOrderItems, setLastOrderItems] = useState(items);
    const [lastOrderTotal, setLastOrderTotal] = useState(totalPrice);
    const [errorMessage, setErrorMessage] = useState('');

    // Manage body scroll
    useEffect(() => {
        if (isCheckoutOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isCheckoutOpen]);

    const handleClose = () => {
        setIsSubmitted(false);
        setErrorMessage('');
        closeCheckout();
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errorMessage) setErrorMessage('');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Validation
        if (!formData.fullName.trim()) {
            setErrorMessage(t.checkout.name + " est requis.");
            return;
        }
        if (!formData.phone.trim() || formData.phone.trim().length < 8) {
            setErrorMessage("Veuillez saisir un numéro de téléphone / WhatsApp valide.");
            return;
        }
        if (!formData.district.trim()) {
            setErrorMessage("Veuillez préciser votre quartier ou un point de repère.");
            return;
        }

        // Generate WhatsApp link with all order data
        const link = generateWhatsAppLink(formData);
        setWhatsAppLink(link);
        setLastOrderItems([...items]);
        setLastOrderTotal(totalPrice);
        setIsSubmitted(true);

        // Open WhatsApp in new tab
        window.open(link, '_blank');

        // Clear local cart
        clearCart();
    };

    return (
        <AnimatePresence>
            {isCheckoutOpen && (
                <div className="fixed inset-0 z-[var(--layer-overlay)] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleClose}
                        className="fixed inset-0 bg-black/85 backdrop-blur-md"
                    />

                    {/* Modal Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className="relative z-10 w-full max-w-xl bg-[#0d0d0d] border border-white/10 rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col"
                    >
                        {/* Header */}
                        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between bg-black/40">
                            <div>
                                <span className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase font-bold block mb-1">
                                    • {t.checkout.orderSummary} ({totalCount > 0 ? totalCount : lastOrderItems.length} {t.cart.itemsCount})
                                </span>
                                <h2 className="text-xl md:text-2xl font-black uppercase text-white tracking-tight">
                                    {t.checkout.title}
                                </h2>
                            </div>
                            <button
                                onClick={handleClose}
                                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                                aria-label="Close modal"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-6 md:p-8 overflow-y-auto space-y-6">
                            {!isSubmitted ? (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    {/* Order Brief Recap */}
                                    <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-3">
                                        <div className="flex justify-between items-center text-xs font-mono text-white/60">
                                            <span>Articles sélectionnés</span>
                                            <span className="text-white font-bold">{totalCount} pièces</span>
                                        </div>
                                        <div className="flex justify-between items-center text-sm font-bold text-white border-t border-white/5 pt-2">
                                            <span>Montant Total</span>
                                            <span className="text-xl font-black text-white font-mono">
                                                {totalPrice.toLocaleString('fr-FR')} <span className="text-xs text-white/50">FCFA</span>
                                            </span>
                                        </div>
                                    </div>

                                    {errorMessage && (
                                        <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-xs font-mono">
                                            {errorMessage}
                                        </div>
                                    )}

                                    {/* Inputs (Single Column for Seamless Mobile Ergonomics) */}
                                    <div className="space-y-4">
                                        {/* Name */}
                                        <div className="space-y-1.5">
                                            <label className="flex items-center gap-2 text-xs font-bold text-white/70 uppercase tracking-wider">
                                                <User size={14} className="text-white/40" />
                                                {t.checkout.name} <span className="text-red-400">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                name="fullName"
                                                value={formData.fullName}
                                                onChange={handleChange}
                                                placeholder={t.checkout.namePlaceholder}
                                                required
                                                className="w-full min-h-[48px] bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-base text-white placeholder-white/20 focus:outline-none focus:border-white focus:bg-white/10 transition-all font-sans"
                                            />
                                        </div>

                                        {/* Phone / WhatsApp */}
                                        <div className="space-y-1.5">
                                            <label className="flex items-center gap-2 text-xs font-bold text-white/70 uppercase tracking-wider">
                                                <Phone size={14} className="text-white/40" />
                                                {t.checkout.phone} <span className="text-red-400">*</span>
                                            </label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                placeholder={t.checkout.phonePlaceholder}
                                                required
                                                className="w-full min-h-[48px] bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-base text-white placeholder-white/20 focus:outline-none focus:border-white focus:bg-white/10 transition-all font-sans font-mono"
                                            />
                                        </div>

                                        {/* City & District */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="space-y-1.5">
                                                <label className="flex items-center gap-2 text-xs font-bold text-white/70 uppercase tracking-wider">
                                                    <MapPin size={14} className="text-white/40" />
                                                    {t.checkout.city} <span className="text-red-400">*</span>
                                                </label>
                                                <select
                                                    name="city"
                                                    value={formData.city}
                                                    onChange={handleChange}
                                                    className="w-full min-h-[48px] bg-[#141414] border border-white/15 rounded-xl px-4 py-3 text-base text-white focus:outline-none focus:border-white transition-all font-sans appearance-none"
                                                >
                                                    <option value="Abomey-Calavi">Abomey-Calavi</option>
                                                    <option value="Cotonou">Cotonou</option>
                                                    <option value="Porto-Novo">Porto-Novo</option>
                                                    <option value="Parakou">Parakou</option>
                                                    <option value="Ouidah">Ouidah</option>
                                                    <option value="Bohicon">Bohicon</option>
                                                    <option value="Autre ville / Bénin">Autre ville / Bénin</option>
                                                    <option value="International (Diaspora)">International (Diaspora)</option>
                                                </select>
                                            </div>

                                            <div className="space-y-1.5">
                                                <label className="flex items-center gap-2 text-xs font-bold text-white/70 uppercase tracking-wider">
                                                    <MapPin size={14} className="text-white/40" />
                                                    {t.checkout.district} <span className="text-red-400">*</span>
                                                </label>
                                                <input
                                                    type="text"
                                                    name="district"
                                                    value={formData.district}
                                                    onChange={handleChange}
                                                    placeholder={t.checkout.districtPlaceholder}
                                                    required
                                                    className="w-full min-h-[48px] bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-base text-white placeholder-white/20 focus:outline-none focus:border-white focus:bg-white/10 transition-all font-sans"
                                                />
                                            </div>
                                        </div>

                                        {/* Payment Method */}
                                        <div className="space-y-2">
                                            <label className="flex items-center gap-2 text-xs font-bold text-white/70 uppercase tracking-wider">
                                                <CreditCard size={14} className="text-white/40" />
                                                {t.checkout.payment}
                                            </label>
                                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                                {[
                                                    { id: 'MTN Mobile Money' as const, label: 'MTN MoMo', badge: 'Recommandé' },
                                                    { id: 'Moov Money' as const, label: 'Moov Flooz', badge: 'Actif' },
                                                    { id: 'Espèces à la livraison' as const, label: 'Espèces / Cash', badge: 'Bénin' }
                                                ].map((method) => {
                                                    const isSelected = formData.paymentMethod === method.id;
                                                    return (
                                                        <button
                                                            key={method.id}
                                                            type="button"
                                                            onClick={() => setFormData(prev => ({ ...prev, paymentMethod: method.id }))}
                                                            className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all min-h-[58px] ${isSelected
                                                                ? 'bg-white text-black border-white shadow-lg'
                                                                : 'bg-white/5 text-white/80 border-white/10 hover:border-white/30'
                                                                }`}
                                                        >
                                                            <span className="text-xs font-bold uppercase">{method.label}</span>
                                                            <span className={`text-[10px] font-mono ${isSelected ? 'text-black/60 font-semibold' : 'text-white/40'}`}>
                                                                {method.badge}
                                                            </span>
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>

                                        {/* Notes */}
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-white/70 uppercase tracking-wider block">
                                                {t.checkout.notes}
                                            </label>
                                            <textarea
                                                name="notes"
                                                rows={2}
                                                value={formData.notes}
                                                onChange={handleChange}
                                                placeholder={t.checkout.notesPlaceholder}
                                                className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-base text-white placeholder-white/20 focus:outline-none focus:border-white focus:bg-white/10 transition-all font-sans resize-none"
                                            />
                                        </div>
                                    </div>

                                    {/* Security & Direct WhatsApp Notice */}
                                    <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-start gap-3 text-xs text-emerald-300 font-mono">
                                        <ShieldCheck size={18} className="flex-shrink-0 mt-0.5" />
                                        <span>{t.checkout.directNotice}</span>
                                    </div>

                                    {/* Submit Button */}
                                    <button
                                        type="submit"
                                        className="w-full min-h-[56px] bg-emerald-500 text-black hover:bg-emerald-400 font-black uppercase tracking-widest text-xs py-4 px-6 rounded-xl transition-all flex items-center justify-center gap-3 shadow-xl active:scale-98"
                                    >
                                        <MessageSquare size={18} />
                                        <span>{t.checkout.submitBtn}</span>
                                        <ArrowRight size={16} />
                                    </button>
                                </form>
                            ) : (
                                /* Success Confirmation State */
                                <div className="text-center py-6 space-y-6">
                                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                                        <CheckCircle2 size={32} />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black uppercase text-white tracking-tight mb-2">
                                            {t.checkout.successTitle}
                                        </h3>
                                        <p className="text-sm text-white/60 max-w-md mx-auto leading-relaxed">
                                            {t.checkout.successDesc}
                                        </p>
                                    </div>

                                    {/* Order Recap Pill */}
                                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 max-w-md mx-auto text-left text-xs font-mono space-y-2">
                                        <div className="text-white/50">Client : <span className="text-white font-bold">{formData.fullName}</span></div>
                                        <div className="text-white/50">Destination : <span className="text-white font-bold">{formData.district}, {formData.city}</span></div>
                                        <div className="text-white/50">Mode de paiement : <span className="text-white font-bold">{formData.paymentMethod}</span></div>
                                        <div className="text-emerald-400 font-bold pt-1 border-t border-white/10">
                                            Total : {lastOrderTotal.toLocaleString('fr-FR')} FCFA ({lastOrderItems.length} articles)
                                        </div>
                                    </div>

                                    {/* Manual WhatsApp Button */}
                                    <div className="space-y-3 pt-2">
                                        <a
                                            href={whatsAppLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center justify-center gap-3 w-full min-h-[52px] bg-emerald-500 text-black hover:bg-emerald-400 font-black uppercase tracking-widest text-xs py-4 px-6 rounded-xl transition-all shadow-xl"
                                        >
                                            <MessageSquare size={18} />
                                            <span>{t.checkout.openWhatsAppBtn}</span>
                                        </a>

                                        <button
                                            type="button"
                                            onClick={handleClose}
                                            className="w-full min-h-[48px] border border-white/20 text-white hover:bg-white/10 font-bold uppercase tracking-widest text-xs py-3 rounded-xl transition-all"
                                        >
                                            {t.checkout.backToShop}
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
