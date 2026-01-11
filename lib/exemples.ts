import { PortfolioItem } from "@/components/home/portfolio-section";

export const exemples: PortfolioItem[] = [
  {
    title: "CaroLol - Festival des Arts Vivants de Charleroi",
    description: "Un site vitrine dynamique pour un festival d'arts vivants majeur en Belgique, mettant en avant la programmation, les artistes internationaux et facilitant les réservations en ligne.",
    image: "/exemples/carolol.png",
    link: "https://www.carolol.be",
    category: "Festival",
    results: [
      { label: "Trafic", value: "+285%" },
      { label: "Réservations", value: "+150%" },
      { label: "Visiteurs", value: "45K/an" }
    ],
    tags: [
      "Calendrier événements",
      "Lien billetterie",
      "Sur-mesure",
      "Newsletter",
      "Galerie artistes"
    ]
  },
  {
    title: "3x8 Group - Productions & Diffusion de Spectacles Vivants",
    description: "Plateforme complète pour une entreprise de production et diffusion, présentant un catalogue riche de spectacles avec dossiers techniques téléchargeables et espace professionnel pour les programmateurs.",
    image: "/exemples/3x8group.png",
    link: "https://3x8group.com",
    category: "Production & Diffusion",
    results: [
      { label: "Spectacles", value: "12" },
      { label: "Partenaires", value: "+40" },
      { label: "Visibilité", value: "+320%" }
    ],
    tags: [
      "Multi-spectacles",
      "Dossiers techniques",
      "Espace pro",
      "Portfolio vidéo",
      "Contact programmateurs",
      "SEO avancé"
    ]
  },
  {
    title: "First Line Production - Agence de Production Événementielle",
    description: "Site corporate élégant pour une agence de production événementielle haut de gamme, mettant en valeur leurs projets prestigieux et leur expertise dans l'organisation de spectacles d'envergure.",
    image: "/exemples/firstlineproduction.png",
    link: "https://firstlineproduction.com",
    category: "Agence Production",
    results: [
      { label: "Leads", value: "+180%" },
      { label: "Projets", value: "25+" },
      { label: "Références", value: "Top" }
    ],
    tags: [
      "Design premium",
      "Portfolio projets",
      "Services détaillés",
      "Blog expertise",
      "Contact B2B",
      "Optimisation mobile"
    ]
  }
];