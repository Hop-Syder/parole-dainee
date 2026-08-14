/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description WhatsApp Floating Button Component
 * @created 2026-01-16
 * @updated 2026-01-16
 * 🌐 ceo.nexuspartners.xyz
 * 📧 daoudaabassichristian@gmail.com
 */

'use client';

import { Phone } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useCart } from '@/context/CartContext';

export default function WhatsAppButton() {
    const [isVisible, setIsVisible] = useState(false);
    const { t, language } = useLanguage();
    const { isCartOpen, isCheckoutOpen, selectedProduct } = useCart();
    const phoneNumber = '22940146337'; // WhatsApp number
    const messageText = language === 'FR'
        ? 'Bonjour Parole d\'Aîné, je souhaiterais avoir des informations.'
        : 'Hello Parole d\'Aîné, I would like to have some information.';
    const message = encodeURIComponent(messageText);

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 1000);
        return () => clearTimeout(timer);
    }, []);

    const handleClick = () => {
        window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
    };

    if (isCartOpen || isCheckoutOpen || selectedProduct) {
        return null;
    }

    return (
        <button
            onClick={handleClick}
            className={`fixed right-6 bottom-6 md:right-8 md:bottom-8 z-[var(--layer-floating-action)]
                w-12 h-12 md:w-14 md:h-14 bg-white text-black
                rounded-full shadow-2xl flex items-center justify-center
                transition-all duration-500 ease-out
                hover:scale-110 active:scale-95
                group
                ${isVisible ? 'opacity-100' : 'opacity-0'}
            `}
            aria-label="Contact via WhatsApp"
        >
            <Phone className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" strokeWidth={0} />

            <span className="absolute right-full mr-4 px-4 py-2 bg-black text-white text-[10px] font-bold tracking-widest uppercase rounded-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-white/10">
                {t.common.whatsapp}
            </span>
        </button>
    );
}
