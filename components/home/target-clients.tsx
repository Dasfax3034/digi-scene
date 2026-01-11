"use client";

import { Card, CardContent } from "@/components/ui/card";
import { 
  Theater, 
  Music, 
  Palette, 
  Building2, 
  Users, 
  Lightbulb 
} from "lucide-react";

const targetClients = [
  {
    icon: Theater,
    title: "Théâtres & Salles",
    description: "Présentez votre programmation, facilitez les réservations et augmentez votre visibilité locale",
    benefits: ["Calendrier interactif", "Billetterie intégrée", "Newsletter programmation"]
  },
  {
    icon: Users,
    title: "Compagnies de spectacle",
    description: "Valorisez vos créations, attirez programmateurs et public avec un portfolio professionnel",
    benefits: ["Dossier artistique en ligne", "Galerie photo/vidéo", "Fiches techniques"]
  },
  {
    icon: Music,
    title: "Artistes & Musiciens",
    description: "Construisez votre image de marque et développez votre notoriété dans le milieu",
    benefits: ["Portfolio artistique", "Calendrier de tournée", "Extraits vidéo/audio"]
  },
  {
    icon: Building2,
    title: "Producteurs & Diffuseurs",
    description: "Gérez plusieurs productions, présentez votre catalogue et facilitez les partenariats",
    benefits: ["Multi-spectacles", "Espace professionnel", "Base de contacts"]
  },
  {
    icon: Palette,
    title: "Arts de la rue",
    description: "Partagez vos performances éphémères et créez une communauté engagée",
    benefits: ["Carte des interventions", "Événements participatifs", "Médias embarqués"]
  },
  {
    icon: Lightbulb,
    title: "Festivals & Événements",
    description: "Centralisez les informations, vendez vos billets et animez votre communauté",
    benefits: ["Programme détaillé", "Billetterie", "Infos pratiques"]
  }
];

export function TargetClients() {
  return (
    <section id="pour-qui" className="py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
            Qui sommes-nous ?
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            Des solutions web adaptées à chaque acteur du spectacle vivant
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {targetClients.map((client, index) => {
            const Icon = client.icon;
            return (
              <Card 
                key={index} 
                className="feature-card group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-2 hover:border-primary/50 opacity-0"
              >
                <CardContent className="p-8">
                  <div className="mb-6 inline-flex p-4 bg-primary/10 rounded-2xl group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold mb-3">
                    {client.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {client.description}
                  </p>
                  <ul className="space-y-2">
                    {client.benefits.map((benefit, idx) => (
                      <li key={idx} className="text-sm flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
