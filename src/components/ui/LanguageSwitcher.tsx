/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description Language Switcher Component (FR/EN)
 * @created 2026-01-19
 * @updated 2026-01-19
 * 🌐 ceo.nexuspartners.xyz
 * 📧 daoudaabassichristian@gmail.com
 */

'use client';

import { Globe } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function LanguageSwitcher() {
    const { language, setLanguage } = useLanguage();

    const toggleLang = () => {
        setLanguage(language === 'FR' ? 'EN' : 'FR');
    };

    return (
        <button
            onClick={toggleLang}
            className="group flex items-center gap-2 transition-all duration-300"
            aria-label="Changer de langue"
        >
            <Globe size={14} className="text-white/50 group-hover:text-white transition-colors" />
            <div className="flex items-center gap-1 text-[10px] font-bold tracking-widest text-white">
                <span className={language === 'FR' ? 'opacity-100' : 'opacity-30'}>FR</span>
                <span className="opacity-20">/</span>
                <span className={language === 'EN' ? 'opacity-100' : 'opacity-30'}>EN</span>
            </div>


        </button>
    );
}
