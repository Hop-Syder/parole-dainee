/**
 * @author @hopsyder
 * @organization Nexus Partners
 * @description Catalog Data Model & Products List for Parole d'Aîné
 * @created 2026-01-16
 * @updated 2026-02-14
 * 🌐 ceo.nexuspartners.xyz
 * 📧 daoudaabassichristian@gmail.com
 */

export interface Product {
    id: number;
    name: string;
    slug: string;
    price: number;
    collection: 'CICATRICE' | 'GBOYA' | 'NICKOLO' | 'BOLINGO' | 'KITOKO';
    category: 'T-Shirt' | 'Casquette';
    image: string;
    gallery: string[];
    badge?: 'NOUVEAU' | 'BESTSELLER' | 'LIMITÉ' | 'POPULAIRE';
    description: string;
    features: string[];
    availableSizes: string[];
    availableColors: { name: string; hex: string }[];
    inStock: boolean;
}

export const PRODUCTS: Product[] = [
    // ==========================================
    // CICATRICE COLLECTION (Heavyweight T-Shirts)
    // ==========================================
    {
        id: 101,
        name: 'T-Shirt Cicatrice N°01 - Signature',
        slug: 't-shirt-cicatrice-01',
        price: 15000,
        collection: 'CICATRICE',
        category: 'T-Shirt',
        image: '/CICATRICE/TEE-CICATRICE-1.jpeg',
        gallery: [
            '/CICATRICE/TEE-CICATRICE-1.jpeg',
            '/CICATRICE/TEE-CICATRICE-2.jpeg',
            '/CICATRICE/TEE-CICATRICE-3.jpeg',
            '/CICATRICE/TEE-CICATRICE-4.jpeg',
        ],
        badge: 'NOUVEAU',
        description: "Pièce maîtresse de la collection Cicatrice. Confectionné en coton lourd 240g/m² avec coupe boxy contemporaine et graphisme signature sérigraphié en haute densité.",
        features: [
            "100% Coton peigné premium 240g/m²",
            "Coupe Oversize Boxy moderne unisexe",
            "Sérigraphie textile haute densité résistante aux lavages",
            "Col rond épais côtelé 3cm anti-déformation",
            "Étiquette tissée collector Parole d'Aîné"
        ],
        availableSizes: ['S', 'M', 'L', 'XL', 'XXL'],
        availableColors: [
            { name: 'Noir Profond', hex: '#0a0a0a' },
            { name: 'Blanc Craie', hex: '#f0f0f0' },
            { name: 'Gris Carbone', hex: '#262626' }
        ],
        inStock: true
    },
    {
        id: 102,
        name: 'T-Shirt Cicatrice N°02 - Street Emblem',
        slug: 't-shirt-cicatrice-02',
        price: 15000,
        collection: 'CICATRICE',
        category: 'T-Shirt',
        image: '/CICATRICE/TEE-CICATRICE-2.jpeg',
        gallery: [
            '/CICATRICE/TEE-CICATRICE-2.jpeg',
            '/CICATRICE/TEE-CICATRICE-1.jpeg',
            '/CICATRICE/TEE-CICATRICE-5.jpeg',
        ],
        description: "Design épuré et percutant. L'esthétique de l'ombre rencontre la précision graphique de nos ateliers créatifs au Bénin.",
        features: [
            "100% Coton peigné 240g/m²",
            "Coupe urbaine droite confortable",
            "Finition surpiqûres renforcées",
            "Confort respirant & toucher ultra-doux"
        ],
        availableSizes: ['S', 'M', 'L', 'XL', 'XXL'],
        availableColors: [
            { name: 'Noir Profond', hex: '#0a0a0a' },
            { name: 'Anthracite', hex: '#333333' }
        ],
        inStock: true
    },
    {
        id: 103,
        name: 'T-Shirt Cicatrice N°03 - Shadow Core',
        slug: 't-shirt-cicatrice-03',
        price: 15000,
        collection: 'CICATRICE',
        category: 'T-Shirt',
        image: '/CICATRICE/TEE-CICATRICE-3.jpeg',
        gallery: [
            '/CICATRICE/TEE-CICATRICE-3.jpeg',
            '/CICATRICE/TEE-CICATRICE-4.jpeg',
            '/CICATRICE/TEE-CICATRICE-6.jpeg',
        ],
        badge: 'BESTSELLER',
        description: "Best-seller absolu de la marque. Une silhouette imposante et un tombé impeccable pour sublimer chaque tenue streetwear.",
        features: [
            "Coton lourd 240g/m² d'exception",
            "Graphisme exclusif dos & poitrine",
            "Prérétréci pour une stabilité dimensionnelle",
            "Livré avec packaging luxe noir mat"
        ],
        availableSizes: ['S', 'M', 'L', 'XL', 'XXL'],
        availableColors: [
            { name: 'Noir Profond', hex: '#0a0a0a' },
            { name: 'Blanc Cassé', hex: '#e8e8e8' }
        ],
        inStock: true
    },
    {
        id: 104,
        name: 'T-Shirt Cicatrice N°04 - Dark Edition',
        slug: 't-shirt-cicatrice-04',
        price: 15000,
        collection: 'CICATRICE',
        category: 'T-Shirt',
        image: '/CICATRICE/TEE-CICATRICE-4.jpeg',
        gallery: [
            '/CICATRICE/TEE-CICATRICE-4.jpeg',
            '/CICATRICE/TEE-CICATRICE-7.jpeg',
            '/CICATRICE/TEE-CICATRICE-8.jpeg',
        ],
        description: "L'élégance dans l'obscurité. Sérigraphie monochrome ton sur ton pour un style discret mais affirmé.",
        features: [
            "100% Coton peigné 240g/m²",
            "Teinture réactive écologique grand teint",
            "Coupe boxy streetwear unisexe"
        ],
        availableSizes: ['S', 'M', 'L', 'XL'],
        availableColors: [
            { name: 'Noir Profond', hex: '#0a0a0a' }
        ],
        inStock: true
    },
    {
        id: 105,
        name: 'T-Shirt Cicatrice N°05 - Raw Cut',
        slug: 't-shirt-cicatrice-05',
        price: 15000,
        collection: 'CICATRICE',
        category: 'T-Shirt',
        image: '/CICATRICE/TEE-CICATRICE-5.jpeg',
        gallery: [
            '/CICATRICE/TEE-CICATRICE-5.jpeg',
            '/CICATRICE/TEE-CICATRICE-6.jpeg',
        ],
        description: "Inspiré par le dynamisme brut de la culture urbaine béninoise. Coupe ample décontractée pour le quotidien.",
        features: [
            "Coton épais ultra-résistant",
            "Manches tombantes style drop-shoulder",
            "Design sérigraphié haute tenue"
        ],
        availableSizes: ['M', 'L', 'XL', 'XXL'],
        availableColors: [
            { name: 'Noir Profond', hex: '#0a0a0a' },
            { name: 'Blanc Pur', hex: '#ffffff' }
        ],
        inStock: true
    },
    {
        id: 106,
        name: 'T-Shirt Cicatrice N°06 - Legacy',
        slug: 't-shirt-cicatrice-06',
        price: 15000,
        collection: 'CICATRICE',
        category: 'T-Shirt',
        image: '/CICATRICE/TEE-CICATRICE-6.jpeg',
        gallery: [
            '/CICATRICE/TEE-CICATRICE-6.jpeg',
            '/CICATRICE/TEE-CICATRICE-7.jpeg',
            '/CICATRICE/TEE-CICATRICE-8.jpeg',
        ],
        badge: 'POPULAIRE',
        description: "Hommage aux valeurs fondamentales et à l'identité visuelle de Parole d'Aîné.",
        features: [
            "100% Coton biologique 240g/m²",
            "Toucher peau de pêche doux",
            "Col renforcé double piqûre"
        ],
        availableSizes: ['S', 'M', 'L', 'XL', 'XXL'],
        availableColors: [
            { name: 'Noir Profond', hex: '#0a0a0a' }
        ],
        inStock: true
    },

    // ==========================================
    // GBOYA COLLECTION (Heritage T-Shirts)
    // ==========================================
    {
        id: 201,
        name: 'T-Shirt Gboya N°01 - Force & Honneur',
        slug: 't-shirt-gboya-01',
        price: 15000,
        collection: 'GBOYA',
        category: 'T-Shirt',
        image: '/GBOYA/TEE-GBOYA-1.jpeg',
        gallery: [
            '/GBOYA/TEE-GBOYA-1.jpeg',
            '/GBOYA/TEE-GBOYA-2.jpeg',
            '/GBOYA/TEE-GBOYA-3.jpeg',
            '/GBOYA/TEE-GBOYA-4.jpeg',
        ],
        badge: 'NOUVEAU',
        description: "Collection Gboya : la célébration de la bravoure et des racines culturelles. Pièce d'exception avec finitions haute couture streetwear.",
        features: [
            "100% Coton peigné 240g/m² premium",
            "Graphisme typographique et symbole Gboya",
            "Coupe boxy oversize unisexe",
            "Étiquette d'authenticité cousue main"
        ],
        availableSizes: ['S', 'M', 'L', 'XL', 'XXL'],
        availableColors: [
            { name: 'Noir Royal', hex: '#0b0b0b' },
            { name: 'Blanc Albâtre', hex: '#f7f7f7' }
        ],
        inStock: true
    },
    {
        id: 202,
        name: 'T-Shirt Gboya N°02 - Urban Pride',
        slug: 't-shirt-gboya-02',
        price: 15000,
        collection: 'GBOYA',
        category: 'T-Shirt',
        image: '/GBOYA/TEE-GBOYA-2.jpeg',
        gallery: [
            '/GBOYA/TEE-GBOYA-2.jpeg',
            '/GBOYA/TEE-GBOYA-5.jpeg',
        ],
        description: "Une silhouette forte et épurée inspirée des récits ancestraux réinventés pour la génération urbaine.",
        features: [
            "Coton lourd 240g/m²",
            "Impression sérigraphique durable",
            "Respirant et indéformable"
        ],
        availableSizes: ['S', 'M', 'L', 'XL'],
        availableColors: [
            { name: 'Noir Royal', hex: '#0b0b0b' }
        ],
        inStock: true
    },
    {
        id: 203,
        name: 'T-Shirt Gboya N°03 - Sagesse Noire',
        slug: 't-shirt-gboya-03',
        price: 15000,
        collection: 'GBOYA',
        category: 'T-Shirt',
        image: '/GBOYA/TEE-GBOYA-3.jpeg',
        gallery: [
            '/GBOYA/TEE-GBOYA-3.jpeg',
            '/GBOYA/TEE-GBOYA-6.jpeg',
            '/GBOYA/TEE-GBOYA-7.jpeg',
        ],
        badge: 'POPULAIRE',
        description: "L'alliance parfaite du confort absolu et du charisme graphique. Conçu pour durer des années.",
        features: [
            "100% Coton peigné 240g/m²",
            "Finitions haut de gamme",
            "Coupe oversize fluide"
        ],
        availableSizes: ['M', 'L', 'XL', 'XXL'],
        availableColors: [
            { name: 'Noir Royal', hex: '#0b0b0b' },
            { name: 'Kaki Profond', hex: '#2b3028' }
        ],
        inStock: true
    },
    {
        id: 204,
        name: 'T-Shirt Gboya N°04 - Racines & Avenir',
        slug: 't-shirt-gboya-04',
        price: 15000,
        collection: 'GBOYA',
        category: 'T-Shirt',
        image: '/GBOYA/TEE-GBOYA-4.jpeg',
        gallery: [
            '/GBOYA/TEE-GBOYA-4.jpeg',
            '/GBOYA/TEE-GBOYA-5.jpeg',
        ],
        description: "Design audacieux conçu à Abomey-Calavi. Représente l'ambition et la voix de la jeunesse.",
        features: [
            "Coton lourd 240g/m²",
            "Encolure doublée résistante",
            "Impression haute précision"
        ],
        availableSizes: ['S', 'M', 'L', 'XL', 'XXL'],
        availableColors: [
            { name: 'Noir Royal', hex: '#0b0b0b' }
        ],
        inStock: true
    },
    {
        id: 205,
        name: 'T-Shirt Gboya N°05 - Visionnaire',
        slug: 't-shirt-gboya-05',
        price: 15000,
        collection: 'GBOYA',
        category: 'T-Shirt',
        image: '/GBOYA/TEE-GBOYA-5.jpeg',
        gallery: [
            '/GBOYA/TEE-GBOYA-5.jpeg',
            '/GBOYA/TEE-GBOYA-7.jpeg',
        ],
        description: "Pièce incontournable de la garde-robe streetwear contemporaine.",
        features: [
            "Coton lourd 240g/m²",
            "Coupe décontractée unisexe",
            "Doux et respirant"
        ],
        availableSizes: ['S', 'M', 'L', 'XL'],
        availableColors: [
            { name: 'Noir Royal', hex: '#0b0b0b' }
        ],
        inStock: true
    },

    // ==========================================
    // NICKOLO COLLECTION (Premium Caps)
    // ==========================================
    {
        id: 301,
        name: 'Casquette Nickolo N°01 - Stealth Black',
        slug: 'casquette-nickolo-01',
        price: 10000,
        collection: 'NICKOLO',
        category: 'Casquette',
        image: '/NICKOLO/CASQUETTE-NiCKOLO-1.jpeg',
        gallery: [
            '/NICKOLO/CASQUETTE-NiCKOLO-1.jpeg',
            '/NICKOLO/CASQUETTE-NiCKOLO-2.jpeg',
            '/NICKOLO/CASQUETTE-NiCKOLO-3.jpeg',
        ],
        badge: 'LIMITÉ',
        description: "Casquette structurée 6 panneaux avec visière incurvée et broderie 3D ultra-dense du monogramme Nickolo.",
        features: [
            "Twill de coton premium structuré",
            "Broderie 3D haute définition à l'avant",
            "Fermeture arrière réglable métallique gravée",
            "Bandeau intérieur anti-transpiration molletonné",
            "Taille unique universelle ajustable"
        ],
        availableSizes: ['Taille Unique / Réglable'],
        availableColors: [
            { name: 'Noir Mat', hex: '#111111' },
            { name: 'Noir & Blanc', hex: '#222222' }
        ],
        inStock: true
    },
    {
        id: 302,
        name: 'Casquette Nickolo N°03 - Urban Rebel',
        slug: 'casquette-nickolo-03',
        price: 10000,
        collection: 'NICKOLO',
        category: 'Casquette',
        image: '/NICKOLO/CASQUETTE-NiCKOLO-3.jpeg',
        gallery: [
            '/NICKOLO/CASQUETTE-NiCKOLO-3.jpeg',
            '/NICKOLO/CASQUETTE-NiCKOLO-4.jpeg',
            '/NICKOLO/CASQUETTE-NiCKOLO-5.jpeg',
        ],
        description: "Design épuré et finitions soignées pour compléter tous vos looks de ville ou de soirée.",
        features: [
            "Structure rigide profil moyen",
            "Broderie industrielle renforcée",
            "Œillets d'aération brodés",
            "Visière précourbée 8 surpiqûres"
        ],
        availableSizes: ['Taille Unique / Réglable'],
        availableColors: [
            { name: 'Noir Mat', hex: '#111111' }
        ],
        inStock: true
    },
    {
        id: 303,
        name: 'Casquette Nickolo N°05 - Iconique',
        slug: 'casquette-nickolo-05',
        price: 10000,
        collection: 'NICKOLO',
        category: 'Casquette',
        image: '/NICKOLO/CASQUETTE-NiCKOLO-5.jpeg',
        gallery: [
            '/NICKOLO/CASQUETTE-NiCKOLO-5.jpeg',
            '/NICKOLO/CASQUETTE-NiCKOLO-6.jpeg',
            '/NICKOLO/CASQUETTE-NiCKOLO-7.jpeg',
        ],
        badge: 'POPULAIRE',
        description: "La casquette la plus demandée de la collection Nickolo. Tombé impeccable et look affirmé.",
        features: [
            "100% Coton sergé lourd",
            "Attache sangle tissu avec boucle métal",
            "Design résistant à l'usure"
        ],
        availableSizes: ['Taille Unique / Réglable'],
        availableColors: [
            { name: 'Noir Mat', hex: '#111111' },
            { name: 'Gris Cendre', hex: '#3f3f3f' }
        ],
        inStock: true
    },
    {
        id: 304,
        name: 'Casquette Nickolo N°07 - Night Driver',
        slug: 'casquette-nickolo-07',
        price: 10000,
        collection: 'NICKOLO',
        category: 'Casquette',
        image: '/NICKOLO/CASQUETTE-NiCKOLO-7.jpeg',
        gallery: [
            '/NICKOLO/CASQUETTE-NiCKOLO-7.jpeg',
            '/NICKOLO/CASQUETTE-NiCKOLO-8.jpeg',
            '/NICKOLO/CASQUETTE-NiCKOLO-9.jpeg',
        ],
        description: "Look sombre et minimaliste, idéale pour les amateurs de streetwear pointu et sobre.",
        features: [
            "Finitions surpiquées",
            "Broderie subtile ton sur ton",
            "Ajustement fluide et rapide"
        ],
        availableSizes: ['Taille Unique / Réglable'],
        availableColors: [
            { name: 'Noir Mat', hex: '#111111' }
        ],
        inStock: true
    },
    {
        id: 305,
        name: 'Casquette Nickolo N°10 - Apex Edition',
        slug: 'casquette-nickolo-10',
        price: 10000,
        collection: 'NICKOLO',
        category: 'Casquette',
        image: '/NICKOLO/CASQUETTE-NiCKOLO-10.jpeg',
        gallery: [
            '/NICKOLO/CASQUETTE-NiCKOLO-10.jpeg',
            '/NICKOLO/CASQUETTE-NiCKOLO-1.jpeg',
        ],
        badge: 'BESTSELLER',
        description: "Édition spéciale anniversaire. Matières nobles et coupe parfaite pour toutes les morphologies.",
        features: [
            "Twill de coton haute densité",
            "Broderie relief blanche et noire",
            "Étiquette intérieure sérigraphiée"
        ],
        availableSizes: ['Taille Unique / Réglable'],
        availableColors: [
            { name: 'Noir Profond', hex: '#0a0a0a' }
        ],
        inStock: true
    },

    // ==========================================
    // KITOKO COLLECTION (Artisan Caps)
    // ==========================================
    {
        id: 501,
        name: 'Casquette Kitoko N°01 - Pure Vibe',
        slug: 'casquette-kitoko-01',
        price: 10000,
        collection: 'KITOKO',
        category: 'Casquette',
        image: '/KITOKO/CASQUETTE-KITOKO-1.jpeg',
        gallery: [
            '/KITOKO/CASQUETTE-KITOKO-1.jpeg',
            '/KITOKO/CASQUETTE-KITOKO-2.jpeg',
            '/KITOKO/CASQUETTE-KITOKO-3.jpeg',
        ],
        badge: 'NOUVEAU',
        description: "Kitoko (« Beau / Élégant »). Une silhouette athlétique et raffinée célébrant la beauté urbaine.",
        features: [
            "Coton brossé doux au toucher",
            "Broderie typographique Kitoko avant-gardiste",
            "Courbure de visière parfaite",
            "Fermeture ajustable snapback / strapback"
        ],
        availableSizes: ['Taille Unique / Réglable'],
        availableColors: [
            { name: 'Noir Urbain', hex: '#141414' },
            { name: 'Blanc Neige', hex: '#fafafa' }
        ],
        inStock: true
    },
    {
        id: 502,
        name: 'Casquette Kitoko N°02 - Élégance Rue',
        slug: 'casquette-kitoko-02',
        price: 10000,
        collection: 'KITOKO',
        category: 'Casquette',
        image: '/KITOKO/CASQUETTE-KITOKO-2.jpeg',
        gallery: [
            '/KITOKO/CASQUETTE-KITOKO-2.jpeg',
            '/KITOKO/CASQUETTE-KITOKO-3.jpeg',
        ],
        description: "Un accessoire signature à porter de jour comme de nuit. Léger, solide et élégant.",
        features: [
            "Tissu respirant haute résistance",
            "Détails brodés contrastants",
            "Ajustable facilement à toutes les têtes"
        ],
        availableSizes: ['Taille Unique / Réglable'],
        availableColors: [
            { name: 'Noir Urbain', hex: '#141414' }
        ],
        inStock: true
    },
    {
        id: 503,
        name: 'Casquette Kitoko N°03 - Solaire',
        slug: 'casquette-kitoko-03',
        price: 10000,
        collection: 'KITOKO',
        category: 'Casquette',
        image: '/KITOKO/CASQUETTE-KITOKO-3.jpeg',
        gallery: [
            '/KITOKO/CASQUETTE-KITOKO-3.jpeg',
            '/KITOKO/CASQUETTE-KITOKO-1.jpeg',
        ],
        badge: 'POPULAIRE',
        description: "Le modèle star de la série Kitoko 2026. Subtile, puissante et intemporelle.",
        features: [
            "Confort longue durée",
            "Finitions premium Parole d'Aîné",
            "Emballage soigné"
        ],
        availableSizes: ['Taille Unique / Réglable'],
        availableColors: [
            { name: 'Noir Urbain', hex: '#141414' }
        ],
        inStock: true
    },

    // ==========================================
    // BOLINGO COLLECTION (Love & Unity Cap)
    // ==========================================
    {
        id: 401,
        name: 'Casquette Bolingo N°01 - Amour & Fraternité',
        slug: 'casquette-bolingo-01',
        price: 10000,
        collection: 'BOLINGO',
        category: 'Casquette',
        image: '/BOLINGO/CASQUETTE-BOLINGO-1.jpeg',
        gallery: [
            '/BOLINGO/CASQUETTE-BOLINGO-1.jpeg',
        ],
        badge: 'LIMITÉ',
        description: "Bolingo (« Amour »). Édition capsule très limitée. Chaque exemplaire est minutieusement vérifié dans nos ateliers.",
        features: [
            "Twill de coton haute qualité",
            "Broderie exclusive Bolingo dorée & blanche",
            "Fermoir en laiton brossé",
            "Édition collector numérotée"
        ],
        availableSizes: ['Taille Unique / Réglable'],
        availableColors: [
            { name: 'Noir Ébène', hex: '#080808' }
        ],
        inStock: true
    }
];

export const COLLECTIONS_LIST = [
    { id: 'TOUT', label: 'Toutes les Collections' },
    { id: 'CICATRICE', label: 'Cicatrice' },
    { id: 'GBOYA', label: 'Gboya' },
    { id: 'NICKOLO', label: 'Nickolo' },
    { id: 'KITOKO', label: 'Kitoko' },
    { id: 'BOLINGO', label: 'Bolingo' }
] as const;

export const CATEGORIES_LIST = [
    { id: 'ALL', label: 'Tous les Articles' },
    { id: 'T-Shirt', label: 'T-Shirts' },
    { id: 'Casquette', label: 'Casquettes' }
] as const;
