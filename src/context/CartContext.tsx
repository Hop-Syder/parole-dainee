/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description Global Cart and Checkout Context with LocalStorage Persistence
 * @created 2026-02-14
 * 🌐 ceo.nexuspartners.xyz
 * 📧 daoudaabassichristian@gmail.com
 */

'use client';

import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { Product } from '@/data/products';

export interface CartItem {
    id: string; // generated from `${productId}-${size}-${color}`
    productId: number;
    name: string;
    slug: string;
    price: number;
    image: string;
    category: string;
    collection: string;
    size: string;
    color: string;
    quantity: number;
}

export interface CheckoutFormData {
    fullName: string;
    phone: string;
    city: string;
    district: string;
    paymentMethod: 'MTN Mobile Money' | 'Moov Money' | 'Espèces à la livraison';
    notes: string;
}

interface CartContextType {
    items: CartItem[];
    totalCount: number;
    totalPrice: number;
    isCartOpen: boolean;
    isCheckoutOpen: boolean;
    selectedProduct: Product | null;
    notification: string | null;
    openCart: () => void;
    closeCart: () => void;
    openCheckout: () => void;
    closeCheckout: () => void;
    openProductDetail: (product: Product) => void;
    closeProductDetail: () => void;
    addItem: (item: {
        product: Product;
        size?: string;
        color?: string;
        quantity?: number;
    }) => void;
    updateQuantity: (id: string, delta: number) => void;
    removeItem: (id: string) => void;
    clearCart: () => void;
    generateWhatsAppLink: (formData: CheckoutFormData) => string;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'parole_daine_cart_v1';
const WHATSAPP_PHONE = '22940146337';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    // Lazy initial state function to read from localStorage safely without cascading renders
    const [items, setItems] = useState<CartItem[]>(() => {
        if (typeof window === 'undefined') return [];
        try {
            const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
            if (saved) {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed)) {
                    return parsed;
                }
            }
        } catch (e) {
            console.error("Failed to parse cart", e);
        }
        return [];
    });

    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [notification, setNotification] = useState<string | null>(null);

    // Save cart to localStorage on state changes
    useEffect(() => {
        try {
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
        } catch (e) {
            console.error("Failed to save cart to localStorage", e);
        }
    }, [items]);

    // Derived values
    const totalCount = useMemo(() => {
        return items.reduce((sum, item) => sum + item.quantity, 0);
    }, [items]);

    const totalPrice = useMemo(() => {
        return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }, [items]);

    const showNotification = useCallback((message: string) => {
        setNotification(message);
        const timer = setTimeout(() => {
            setNotification(null);
        }, 3500);
        return () => clearTimeout(timer);
    }, []);

    const openCart = useCallback(() => {
        setSelectedProduct(null);
        setIsCheckoutOpen(false);
        setIsCartOpen(true);
    }, []);
    const closeCart = useCallback(() => setIsCartOpen(false), []);

    const openCheckout = useCallback(() => {
        setIsCartOpen(false);
        setSelectedProduct(null);
        setIsCheckoutOpen(true);
    }, []);
    const closeCheckout = useCallback(() => setIsCheckoutOpen(false), []);

    const openProductDetail = useCallback((product: Product) => {
        setIsCartOpen(false);
        setIsCheckoutOpen(false);
        setSelectedProduct(product);
    }, []);
    const closeProductDetail = useCallback(() => {
        setSelectedProduct(null);
    }, []);

    const addItem = useCallback(({
        product,
        size,
        color,
        quantity = 1
    }: {
        product: Product;
        size?: string;
        color?: string;
        quantity?: number;
    }) => {
        const chosenSize = size || (product.availableSizes.length > 0 ? product.availableSizes[0] : 'Unique');
        const chosenColor = color || (product.availableColors.length > 0 ? product.availableColors[0].name : 'Standard');
        const itemId = `${product.id}-${chosenSize}-${chosenColor}`;

        setItems((prevItems) => {
            const existingIndex = prevItems.findIndex(i => i.id === itemId);
            if (existingIndex > -1) {
                const updated = [...prevItems];
                updated[existingIndex] = {
                    ...updated[existingIndex],
                    quantity: updated[existingIndex].quantity + quantity
                };
                return updated;
            } else {
                const newItem: CartItem = {
                    id: itemId,
                    productId: product.id,
                    name: product.name,
                    slug: product.slug,
                    price: product.price,
                    image: product.image,
                    category: product.category,
                    collection: product.collection,
                    size: chosenSize,
                    color: chosenColor,
                    quantity: Math.max(1, quantity)
                };
                return [...prevItems, newItem];
            }
        });

        showNotification(`✓ ${product.name} (${chosenSize}) ajouté au panier !`);
        setSelectedProduct(null);
        setIsCheckoutOpen(false);
        setIsCartOpen(true);
    }, [showNotification]);

    const updateQuantity = useCallback((id: string, delta: number) => {
        setItems((prevItems) => {
            return prevItems
                .map(item => {
                    if (item.id === id) {
                        const newQty = item.quantity + delta;
                        return newQty > 0 ? { ...item, quantity: newQty } : null;
                    }
                    return item;
                })
                .filter((item): item is CartItem => item !== null);
        });
    }, []);

    const removeItem = useCallback((id: string) => {
        setItems((prevItems) => prevItems.filter(item => item.id !== id));
    }, []);

    const clearCart = useCallback(() => {
        setItems([]);
        try {
            localStorage.removeItem(LOCAL_STORAGE_KEY);
        } catch (e) {
            console.error(e);
        }
    }, []);

    const generateWhatsAppLink = useCallback((formData: CheckoutFormData) => {
        const now = new Date();
        const dateFormatted = now.toLocaleDateString('fr-FR', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });

        let text = `🛍️ *NOUVELLE COMMANDE — PAROLE D'AÎNÉ*\n`;
        text += `📅 *Date :* ${dateFormatted}\n\n`;

        text += `👤 *INFORMATIONS CLIENT :*\n`;
        text += `• *Nom & Prénom :* ${formData.fullName}\n`;
        text += `• *Téléphone / WhatsApp :* ${formData.phone}\n`;
        text += `• *Ville :* ${formData.city}\n`;
        text += `• *Quartier / Repère :* ${formData.district}\n`;
        text += `• *Mode de règlement :* ${formData.paymentMethod}\n`;
        if (formData.notes && formData.notes.trim()) {
            text += `• *Consignes :* ${formData.notes.trim()}\n`;
        }

        text += `\n📦 *ARTICLES SÉLECTIONNÉS (${totalCount}) :*\n`;
        items.forEach((item, index) => {
            const itemTotal = (item.price * item.quantity).toLocaleString('fr-FR');
            text += `${index + 1}. *${item.name}* (x${item.quantity})\n`;
            text += `   - Taille : ${item.size} | Couleur : ${item.color}\n`;
            text += `   - Prix unitaire : ${item.price.toLocaleString('fr-FR')} FCFA\n`;
            text += `   - Sous-total : ${itemTotal} FCFA\n\n`;
        });

        text += `💰 *MONTANT TOTAL : ${totalPrice.toLocaleString('fr-FR')} FCFA*\n`;
        text += `----------------------------------------\n`;
        text += `✨ *Merci pour votre commande chez Parole d'Aîné !*\n`;
        text += `_Nous confirmons la disponibilité et organisons votre livraison immédiatement._`;

        const encoded = encodeURIComponent(text);
        return `https://wa.me/${WHATSAPP_PHONE}?text=${encoded}`;
    }, [items, totalCount, totalPrice]);

    return (
        <CartContext.Provider
            value={{
                items,
                totalCount,
                totalPrice,
                isCartOpen,
                isCheckoutOpen,
                selectedProduct,
                notification,
                openCart,
                closeCart,
                openCheckout,
                closeCheckout,
                openProductDetail,
                closeProductDetail,
                addItem,
                updateQuantity,
                removeItem,
                clearCart,
                generateWhatsAppLink
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
