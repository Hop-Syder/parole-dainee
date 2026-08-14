# 🌟 Parole d'Aîné - Urban Wear & Creative Design

![Version](https://img.shields.io/badge/version-1.0.0-orange.svg)
![Next.js](https://img.shields.io/badge/Next.js-16.1.3-black.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

> Site e-commerce hybride moderne pour la mode urbaine et les services de design au Bénin 🇧🇯

**Développé par** [@hopsyder](https://github.com/hopsyder) | **Organisation**: [Nexus Partners](https://ceo.nexuspartners.xyz)

---

## 📋 Table des Matières

- [À Propos](#-à-propos)
- [Fonctionnalités](#-fonctionnalités)
- [Technologies](#-technologies)
- [Installation](#-installation)
- [Utilisation](#-utilisation)
- [Architecture](#-architecture)
- [Contact](#-contact)

---

## 🎯 À Propos

**Parole d'Aîné** est une marque de mode urbaine authentique basée à Abomey-Calavi, Bénin. Notre plateforme e-commerce combine :

- 🛍️ **Vente de vêtements urbains** (streetwear, t-shirts, hoodies, accessoires)
- 🎨 **Services de design créatif** (graphisme, création de logo, identité visuelle, publicité)

### Objectifs du Projet

1. ✨ Présenter l'activité multiservices + mode
2. 🚀 Gagner en crédibilité et image professionnelle
3. 👥 Acquérir de nouveaux clients
4. 💰 Vendre en ligne (Focus E-commerce)

---

## ✨ Fonctionnalités

### 🏪 E-commerce Hybride

- **Catalogue produits** avec filtres et recherche
- **Panier intelligent** avec redirection WhatsApp
- **Commande rapide** via WhatsApp Business
- **Système de favoris** pour sauvegarder les produits

### 🎨 Design & UX

- ✅ **Design responsive** optimisé mobile-first
- ✅ **Animations GSAP** fluides et professionnelles
- ✅ **Smooth scroll** avec Lenis
- ✅ **Micro-interactions** pour engagement utilisateur
- ✅ **Gradients riches** et palette de couleurs vibrante
- ✅ **Dark mode** ready (palette pré-configurée)

### 📱 Intégrations

- **WhatsApp Business** : Contact rapide & finalisation commandes
- **Réseaux sociaux** : Instagram, Facebook, Twitter
- **SEO optimisé** : Métadonnées complètes, structure sémantique

### 🎯 Expérience Utilisateur

- Temps de chargement ultra-rapide (Next.js + Turbopack)
- Navigation intuitive et fluide
- Bouton WhatsApp flottant toujours accessible
- Social proof (avis clients, nombre de clients satisfaits)

---

## 🛠 Technologies

### Core Framework

- **Next.js 16.1.3** (React) - Framework full-stack
- **TypeScript 5.x** - Typage statique
- **TailwindCSS 4** - Styling utility-first
- **React 19.2.3** - Bibliothèque UI

### Animations & 3D

- **GSAP (GreenSock)** - Animations complexes & ScrollTrigger
- **Framer Motion** - Animations UI et transitions
- **Lenis** - Smooth scroll premium
- **Three.js** - Moteur 3D (préparé pour futurs éléments 3D)
- **React Three Fiber (R3F)** - Three.js pour React
- **React Three Drei** - Helpers R3F

### UI/UX

- **Lucide React** - Icônes modernes
- **clsx & tailwind-merge** - Utilitaires className
- **Inter Font** (Google Fonts) - Typographie moderne

---

## 🚀 Installation

### Prérequis

- Node.js 20.x ou supérieur
- npm ou yarn

### Étapes

1. **Cloner le repository**

```bash
git clone https://github.com/hopsyder/parole-daine.git
cd parole-daine
```

2. **Installer les dépendances**

```bash
npm install
```

3. **Lancer le serveur de développement**

```bash
npm run dev
```

4. **Ouvrir le navigateur**

```
http://localhost:3000
```

---

## 📖 Utilisation

### Scripts Disponibles

```bash
# Développement (avec Turbopack)
npm run dev

# Build production
npm run build

# Lancer en production
npm start

# Linting
npm run lint
```

### Structure des Commandes Clients

Le site utilise un système hybride :

1. **Client navigue** sur le catalogue
2. **Client ajoute** des produits au panier
3. **Client clique** "Commander"
4. **Redirection automatique** vers WhatsApp avec message pré-rempli
5. **Finalisation** de la commande directement sur WhatsApp

---

## 🏗 Architecture

### Structure des Fichiers

```
parole-daine/
├── src/
│   ├── app/
│   │   ├── globals.css          # Design system global
│   │   ├── layout.tsx            # Layout principal + SEO
│   │   └── page.tsx              # Page d'accueil
│   └── components/
│       ├── layout/
│       │   ├── Header.tsx        # Navigation sticky
│       │   └── Footer.tsx        # Footer premium
│       ├── sections/
│       │   ├── HeroSection.tsx   # Hero avec GSAP
│       │   └── FeaturedSection.tsx # Produits vedettes
│       ├── ui/
│       │   └── WhatsAppButton.tsx # Bouton flottant
│       └── 3d/                   # Composants 3D (futurs)
├── public/                       # Assets statiques
└── package.json
```

### Design System

Le fichier `globals.css` contient :

- **Tokens de design** (couleurs, espacements, typographie)
- **Variables CSS custom properties**
- **Utilitaires réutilisables** (container, gradients, glass effects)
- **Animations keyframes** (fadeIn, slideIn, float, etc.)
- **Responsive breakpoints**

### Palette de Couleurs

```css
--color-primary: #ff6b35; /* Orange vibrant - Énergie */
--color-secondary: #004e89; /* Bleu profond - Confiance */
--color-accent: #f7cb15; /* Or - Premium */
--color-dark: #0a0a0a; /* Presque noir */
--color-light: #f8f9fa; /* Blanc cassé */
```

---

## 📞 Contact

### Parole d'Aîné

- 📧 **Email** : paroledaine@gmail.com
- 📱 **WhatsApp** : +229 40 14 63 37
- 📍 **Lieu** : Abomey-Calavi, Bénin
- 🌐 **Site web** : (à déployer)

### Développeur

- 👤 **@hopsyder** - Dexty (Agent IA Full Stack)
- 🏢 **Nexus Partners**
- 🌐 [ceo.nexuspartners.xyz](https://ceo.nexuspartners.xyz)
- 📧 daoudaabassichristian@gmail.com

---

## 📄 License

Ce projet est sous licence MIT. Développé avec ❤️ par Nexus Partners.

---

## 🎨 Captures d'Écran

_(À ajouter après déploiement)_

---

## 🚧 Roadmap

- [ ] Ajouter système de gestion de panier complet
- [ ] Intégrer KKiaPay / Fedapay pour paiements mobiles
- [ ] Implémenter authentification utilisateur
- [ ] Ajouter dashboard admin pour gestion produits
- [ ] Créer éléments 3D interactifs (vêtements en 3D)
- [ ] Implémenter système de newsletter
- [ ] Ajouter blog pour actualités
- [ ] Développer section "Nos Services" détaillée
- [ ] Intégrer analytics (Google Analytics)
- [ ] Tests E2E avec Playwright

---

**Made with 💛 in Bénin 🇧🇯**
