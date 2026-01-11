"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Building2, 
  Users, 
  Music, 
  Theater,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import Link from "next/link";

type ClientType = "theatre" | "producteur" | "artiste" | "compagnie" | null;

const clientTypes = [
  {
    id: "theatre" as const,
    icon: Theater,
    label: "Théâtre / Salle",
    description: "Je gère une salle de spectacle"
  },
  {
    id: "producteur" as const,
    icon: Building2,
    label: "Producteur / Diffuseur",
    description: "Je produis ou diffuse des spectacles"
  },
  {
    id: "compagnie" as const,
    icon: Users,
    label: "Compagnie",
    description: "J'ai une compagnie de spectacle"
  },
  {
    id: "artiste" as const,
    icon: Music,
    label: "Artiste",
    description: "Je suis artiste/musicien solo"
  }
];

type PackRecommendation = {
  recommended: string;
  reason: string;
  features: string[];
  alternative?: string;
  alternativeText?: string;
};

const packRecommendations: Record<Exclude<ClientType, null>, PackRecommendation> = {
  theatre: {
    recommended: "premium",
    reason: "Pour gérer une programmation complète, les liens billetterie et toucher un large public",
    features: [
      "Calendrier de programmation interactif",
      "Lien billetterie",
      "Base de données artistes",
      "Newsletter automatisée",
      "Espace professionnel partenaires"
    ]
  },
  producteur: {
    recommended: "premium",
    reason: "Pour présenter plusieurs productions avec un catalogue professionnel complet",
    features: [
      "Gestion multi-spectacles",
      "Dossiers techniques téléchargeables",
      "Espace presse sécurisé",
      "Portfolio productions",
      "Outils de networking"
    ]
  },
  compagnie: {
    recommended: "complet",
    reason: "Pour valoriser vos créations et attirer programmateurs et subventions",
    features: [
      "Portfolio artistique complet",
      "Dossier de diffusion en ligne",
      "Galerie photo/vidéo HD",
      "Calendrier de tournée",
      "Page équipe artistique"
    ],
    alternative: "premium",
    alternativeText: "Si vous avez plusieurs spectacles ou productions"
  },
  artiste: {
    recommended: "essentiel",
    reason: "Pour établir votre présence en ligne et être trouvable rapidement",
    features: [
      "Site vitrine professionnel",
      "Galerie média (photos/vidéos)",
      "Dates de concerts",
      "Bio et parcours artistique",
      "Contact direct"
    ],
    alternative: "complet",
    alternativeText: "Si vous avez une actualité riche et des tournées régulières"
  }
};

export function PackRecommendation() {
  const [selectedType, setSelectedType] = useState<ClientType>(null);

  const recommendation = selectedType ? packRecommendations[selectedType] : null;

  return (
    <section id="recommandation" className="py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
            Quel pack vous correspond ?
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            Laissez-nous vous guider vers la solution adaptée à votre structure
          </p>
        </div>

        <div className="mb-12">
          <h3 className="text-2xl font-bold text-center mb-8">
            Je suis...
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {clientTypes.map((type) => {
              const Icon = type.icon;
              const isSelected = selectedType === type.id;
              
              return (
                <Card
                  key={type.id}
                  className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                    isSelected 
                      ? 'border-2 border-primary shadow-xl scale-105' 
                      : 'border-2 border-border hover:border-primary/50'
                  }`}
                  onClick={() => setSelectedType(type.id)}
                >
                  <CardContent className="p-6 text-center">
                    <div className={`mb-4 inline-flex p-4 rounded-2xl transition-colors ${
                      isSelected ? 'bg-primary text-primary-foreground' : 'bg-primary/10 text-primary'
                    }`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <h4 className="font-bold mb-2">{type.label}</h4>
                    <p className="text-sm text-muted-foreground">{type.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {recommendation && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="border-2 border-primary bg-primary/5">
              <CardContent className="p-8 md:p-12">
                <div className="flex items-start gap-4 mb-6">
                  <CheckCircle2 className="w-8 h-8 text-primary shrink-0 mt-1" />
                  <div>
                    <h3 className="text-3xl font-serif font-bold mb-3">
                      Nous recommandons le Pack{' '}
                      <span className="text-primary capitalize">
                        {recommendation.recommended}
                      </span>
                    </h3>
                    <p className="text-lg text-muted-foreground mb-6">
                      {recommendation.reason}
                    </p>
                  </div>
                </div>

                <div className="mb-8">
                  <h4 className="font-bold text-xl mb-4">
                    Fonctionnalités clés pour vous :
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {recommendation.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {recommendation && recommendation.alternative && (
                  <div className="mb-8 p-6 bg-background rounded-lg border">
                    <p className="text-sm font-medium mb-2">
                      💡 Vous pourriez aussi considérer :
                    </p>
                    <p className="text-muted-foreground">
                      <strong className="text-foreground">
                        Pack {recommendation.alternative}
                      </strong>{' '}
                      - {recommendation.alternativeText}
                    </p>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="text-lg group">
                    <Link href="#packs" className="flex items-center gap-2">
                      Voir les détails du pack
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="text-lg">
                    <Link href="#contact">
                      Demander un devis personnalisé
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {!selectedType && (
          <div className="text-center text-muted-foreground">
            <p className="text-lg">
              👆 Sélectionnez votre profil pour obtenir une recommandation personnalisée
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
