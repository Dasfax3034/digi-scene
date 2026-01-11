"use client";

import { Card, CardContent } from "@/components/ui/card";
import { 
  MessageSquare, 
  Pencil, 
  Code, 
  Rocket,
  CheckCircle2 
} from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    number: "01",
    title: "Échange & Analyse",
    description: "Nous discutons de votre projet, vos besoins, votre identité artistique et vos objectifs de visibilité",
    duration: "1-2 jours"
  },
  {
    icon: Pencil,
    number: "02",
    title: "Design & Maquette",
    description: "Création de maquettes personnalisées qui reflètent l'essence de votre univers artistique",
    duration: "3-5 jours"
  },
  {
    icon: Code,
    number: "03",
    title: "Développement",
    description: "Intégration technique, optimisation SEO, mise en place des fonctionnalités et du contenu",
    duration: "5-7 jours"
  },
  {
    icon: CheckCircle2,
    number: "04",
    title: "Tests & Ajustements",
    description: "Validation complète, corrections, formation à l'administration de votre site",
    duration: "2-3 jours"
  },
  {
    icon: Rocket,
    number: "05",
    title: "Lancement",
    description: "Mise en ligne, configuration SEO finale, suivi des premiers jours et support continu",
    duration: "1 jour"
  }
];

export function ProcessSection() {
  return (
    <section id="processus" className="py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
            Notre processus de création
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            De l&apos;idée à la mise en ligne : un parcours transparent et collaboratif
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="space-y-6">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Card 
                  key={index}
                  className="feature-card group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/50 opacity-0"
                >
                  <CardContent className="p-6 md:p-8">
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                      <div className="flex items-center gap-4 md:gap-6 shrink-0">
                        <div className="text-6xl md:text-7xl font-bold text-primary/10 group-hover:text-primary/20 transition-colors">
                          {step.number}
                        </div>
                        <div className="p-4 bg-primary/10 rounded-2xl group-hover:bg-primary/20 transition-colors">
                          <Icon className="w-8 h-8 text-primary" />
                        </div>
                      </div>
                      <div className="grow">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                          <h3 className="text-2xl font-bold mb-2 md:mb-0">
                            {step.title}
                          </h3>
                          <span className="text-sm font-medium text-primary bg-primary/10 px-4 py-1 rounded-full w-fit">
                            {step.duration}
                          </span>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-lg text-muted-foreground">
            <strong className="text-foreground">Délai moyen total : 15 jours</strong> pour un site complet
            <br />
            <span className="text-sm">(peut varier selon la complexité du projet)</span>
          </p>
        </div>
      </div>
    </section>
  );
}
