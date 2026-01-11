"use client";

import { Card, CardContent } from "@/components/ui/card";
import { 
  TrendingUp, 
  Eye, 
  Target, 
  Zap,
  Award,
  Heart,
  Users,
  Calendar
} from "lucide-react";

const benefits = [
  {
    icon: Eye,
    title: "Visibilité accrue",
    description: "Soyez trouvé facilement par votre public et les programmateurs grâce à un référencement optimisé pour le secteur culturel"
  },
  {
    icon: Users,
    title: "Remplissez vos salles",
    description: "Convertissez vos visiteurs en spectateurs avec un parcours de réservation fluide et des call-to-action efficaces"
  },
  {
    icon: Award,
    title: "Image professionnelle",
    description: "Projetez une identité forte et cohérente qui reflète la qualité de vos productions artistiques"
  },
  {
    icon: Calendar,
    title: "Gestion simplifiée",
    description: "Mettez à jour votre programmation, vos actualités et votre galerie facilement, sans compétences techniques"
  },
  {
    icon: Target,
    title: "Ciblage précis",
    description: "Touchez le bon public : amateurs de théâtre, programmateurs culturels, journalistes, partenaires institutionnels"
  },
  {
    icon: Zap,
    title: "Performance optimale",
    description: "Sites ultra-rapides qui chargent instantanément, même avec des médias riches (photos, vidéos HD)"
  },
  {
    icon: Heart,
    title: "Engagement communauté",
    description: "Créez du lien avec votre public via newsletter, réseaux sociaux et contenus exclusifs"
  },
  {
    icon: TrendingUp,
    title: "Croissance mesurable",
    description: "Suivez vos statistiques : visiteurs, réservations, sources de trafic pour optimiser votre stratégie"
  }
];

export function BenefitsSection() {
  return (
    <section id="benefices" className="py-24 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
            Pourquoi un site web professionnel ?
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            Dans le spectacle vivant, votre présence en ligne est votre première scène
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card 
                key={index}
                className="feature-card group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-2 hover:border-primary/50 opacity-0"
              >
                <CardContent className="p-6">
                  <div className="mb-4 inline-flex p-3 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
