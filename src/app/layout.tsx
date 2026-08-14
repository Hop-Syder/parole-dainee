/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description Root Layout with Cart & Language Providers - Parole d'Aîné
 * @created 2026-01-16
 * @updated 2026-02-14
 * 🌐 ceo.nexuspartners.xyz
 * 📧 daoudaabassichristian@gmail.com
 */

import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/cart/CartDrawer";
import CheckoutModal from "@/components/cart/CheckoutModal";
import ProductDetailModal from "@/components/shop/ProductDetailModal";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Parole d'Aîné - Urban Wear & Creative Design | Abomey-Calavi, Bénin",
  description: "Découvrez Parole d'Aîné, votre destination pour la mode urbaine authentique et le design créatif au Bénin. Vêtements streetwear, graphisme, et services de design professionnel.",
  keywords: ["mode urbaine", "streetwear Bénin", "vêtements urbains", "design graphique", "Parole d'Aîné", "Abomey-Calavi", "fashion Bénin"],
  authors: [{ name: "Parole d'Aîné" }],
  creator: "Nexus Partners",
  openGraph: {
    title: "Parole d'Aîné - Urban Wear & Creative Design",
    description: "Mode urbaine authentique et design créatif au Bénin",
    url: "https://paroledaine.com",
    siteName: "Parole d'Aîné",
    locale: "fr_BJ",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Parole d'Aîné - Urban Wear & Creative Design",
    description: "Mode urbaine authentique et design créatif au Bénin",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${montserrat.variable} ${poppins.variable} antialiased bg-[#050505] text-white selection:bg-white selection:text-black overflow-x-hidden`}>
        <LanguageProvider>
          <CartProvider>
            {children}
            <CartDrawer />
            <CheckoutModal />
            <ProductDetailModal />
          </CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
