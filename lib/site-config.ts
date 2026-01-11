// Métadonnées et constantes partagées
export const siteConfig = {
  name: "DigiScene",
  description:
    "Agence web spécialisée dans la création de sites élégants et performants pour les compagnies de théâtre, théâtres, salles de spectacle, artistes, musiciens, producteurs et diffuseurs du spectacle vivant. Augmentez votre visibilité, remplissez vos salles et développez votre présence digitale.",
  url: "https://www.digi-scene.fr",
  ogImage: "/og-image.jpg",
  links: {
    linkedin: "https://linkedin.com/company/digiscene",
  },
  contact: {
    email: "contact@digi-scene.fr",
    phone: "+33 1 23 45 67 89",
    address: "Paris, France",
    hours: "Lun-Ven : 9h-18h",
  },
  social: {
    twitter: "@digiscene",
    instagram: "@digiscene",
  },
  keywords: [
    // Mots-clés généraux spectacle vivant
    "site web spectacle vivant",
    "création site spectacle",
    "agence web spectacle vivant",
    "site internet spectacle",
    
    // Théâtres et salles
    "site web théâtre",
    "création site théâtre",
    "site internet salle de spectacle",
    "billetterie en ligne théâtre",
    "programmation théâtre site web",
    
    // Compagnies et artistes
    "site web compagnie théâtre",
    "site internet artiste",
    "site web musicien",
    "portfolio artiste spectacle",
    "site compagnie danse",
    "site web arts de la rue",
    
    // Production et diffusion
    "site producteur spectacle",
    "site diffuseur culturel",
    "site agence production événementielle",
    "catalogue spectacles en ligne",
    
    // Services et bénéfices
    "augmenter visibilité spectacle",
    "remplir salle spectacle",
    "référencement spectacle vivant",
    "SEO spectacle vivant",
    "présence digitale artiste",
    
    // Local
    "agence web Paris spectacle",
    "création site culturel France",
    "web design spectacle vivant",
  ],
  author: "DigiScene",
  creator: "DigiScene",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "DigiScene",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@digiscene",
  },
  // Schema.org structured data
  structuredData: {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://www.digi-scene.fr",
    "name": "DigiScene",
    "description": "Agence web spécialisée dans la création de sites pour le spectacle vivant",
    "url": "https://www.digi-scene.fr",
    "logo": "https://www.digi-scene.fr/logo.png",
    "image": "https://www.digi-scene.fr/og-image.jpg",
    "telephone": "+33123456789",
    "email": "contact@digi-scene.fr",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Paris",
      "addressCountry": "FR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "48.8566",
      "longitude": "2.3522"
    },
    "areaServed": {
      "@type": "Country",
      "name": "France"
    },
    "serviceType": [
      "Création site web",
      "Web design",
      "Développement web",
      "SEO",
      "Hébergement web"
    ],
    "audience": {
      "@type": "Audience",
      "audienceType": [
        "Théâtres",
        "Compagnies de spectacle",
        "Artistes",
        "Musiciens",
        "Producteurs de spectacles",
        "Diffuseurs culturels",
        "Festivals"
      ]
    },
    "priceRange": "€€",
    "openingHours": "Mo-Fr 09:00-18:00"
  }
};

// Métadonnées par page
export const pageMetadata = {
  home: {
    title: "DigiScene - Création de sites web pour le spectacle vivant",
    description:
      "Sites web élégants et performants pensés pour la diffusion, les spectacles, les artistes, les programmateurs et votre visibilité.",
  },
  mentionsLegales: {
    title: "Mentions Légales - DigiScene",
    description: "Mentions légales et informations réglementaires de DigiScene.",
  },
  cgv: {
    title: "Conditions Générales de Vente - DigiScene",
    description: "Conditions commerciales et conditions d'utilisation des services DigiScene.",
  },
  politiqueConfidentialite: {
    title: "Politique de Confidentialité - DigiScene",
    description: "Politique de confidentialité et protection des données personnelles chez DigiScene.",
  },
  cookies: {
    title: "Gestion des Cookies - DigiScene",
    description: "Gestion des cookies et consentements chez DigiScene.",
  },
  faq: {
    title: "Foire aux Questions - DigiScene",
    description: "Questions fréquemment posées et réponses sur les services DigiScene.",
  },
};

// Types de packs
export const packs = [
  {
    name: "Starter",
    description: "Site vitrine basique",
    price: "À partir de 1500€",
    features: [
      "Site vitrine professionnel",
      "5 pages maximum",
      "Optimisation SEO basique",
      "Mobile responsive",
      "Formulaire de contact",
      "Domain et hébergement 1 an",
    ],
  },
  {
    name: "Professional",
    description: "Site complet avec galerie",
    price: "À partir de 3000€",
    features: [
      "Tout du pack Starter",
      "Jusqu'à 10 pages",
      "Galerie multimédia",
      "Blog intégré",
      "Optimisation SEO avancée",
      "Analytics intégré",
      "Support client 3 mois",
    ],
  },
  {
    name: "Premium",
    description: "Solution sur mesure complète",
    price: "À partir de 5000€",
    features: [
      "Tout du pack Professional",
      "Pages illimitées",
      "Boutique e-commerce optionnelle",
      "Animations personnalisées",
      "Intégrations avancées",
      "Support client 12 mois",
      "Maintenance incluse",
      "Consulting SEO personnalisé",
    ],
  },
];

// Navigation
export const navItems = [
  { href: "#accueil", label: "Accueil" },
  { href: "#pourquoi", label: "Pourquoi" },
  { href: "#travailler-avec-nous", label: "Services" },
  { href: "#packs", label: "Packs" },
  { href: "#exemples", label: "Exemples" },
  { href: "#contact", label: "Contact" },
];

// Footer links
export const footerLinks = {
  navigation: [
    { href: "#accueil", label: "Accueil" },
    { href: "#pourquoi", label: "Pourquoi" },
    { href: "#packs", label: "Nos Packs" },
    { href: "#exemples", label: "Exemples" },
    { href: "#contact", label: "Contact" },
  ],
  legal: [
    { href: "/mentions-legales", label: "Mentions légales" },
    { href: "/cgv", label: "CGV" },
    { href: "/politique-confidentialite", label: "Politique de confidentialité" },
    { href: "/cookies", label: "Gestion des cookies" },
    { href: "/foire-aux-questions", label: "FAQ" },
  ],
};
