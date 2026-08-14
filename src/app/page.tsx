/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description Landing Page - Parole d'Aîné
 * @created 2026-01-16
 * @updated 2026-01-16
 * 🌐 ceo.nexuspartners.xyz
 * 📧 daoudaabassichristian@gmail.com
 */

'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import Marquee from '@/components/sections/Marquee';
import FeaturedSection from '@/components/sections/FeaturedSection';
import ServicesSection from '@/components/sections/ServicesSection';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import CustomCursor from '@/components/ui/CustomCursor';
import LoadingScreen from '@/components/ui/LoadingScreen';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time for 3D and assets
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {isLoading && <LoadingScreen />}
      </AnimatePresence>

      <CustomCursor />
      <Header />
      <main>
        <HeroSection />
        <Marquee />
        <FeaturedSection />
        <ServicesSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
