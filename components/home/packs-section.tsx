"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Sparkles } from "lucide-react";
import Link from "next/link";
import { PackComparator } from "@/components/pack-comparator";
import { OrganicBlob2, OrganicBlob5 } from "@/components/organic-shapes";

export function PacksSection() {
  return (
    <section id="packs" className="relative py-24 lg:py-32 bg-muted/20 overflow-hidden">
      <OrganicBlob2 className="organic-shape absolute top-1/4 right-0 w-[450px] h-[450px] text-primary/5 translate-x-1/2" />
      <OrganicBlob5 className="organic-shape absolute bottom-1/4 left-0 w-[400px] h-[400px] text-accent/5 -translate-x-1/2" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-16 lg:mb-20">
          <Badge variant="outline" className="mb-6 text-base px-4 py-2">
            <Sparkles className="size-4 mr-2" />
            Nos offres
          </Badge>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
            Nos Packs & Tarifs
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto font-light leading-relaxed">
            Des solutions transparentes adaptées à chaque budget et ambition
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto mb-12">
          {/* Pack Essentiel */}
          <Card className="feature-card flex flex-col justify-between border-2 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group opacity-0">
            <CardHeader>
              <CardTitle className="text-3xl font-serif">
                Pack Essentiel
              </CardTitle>
              <CardDescription className="text-lg mt-2">
                Exister & Être trouvable
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-8">
                <span className="text-5xl font-bold text-primary">650€</span>
                <span className="text-muted-foreground"> TTC</span>
                <p className="text-xs text-muted-foreground mt-1">À partir de</p>
              </div>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Site vitrine 1-3 pages</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Design responsive (mobile/tablette/desktop)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Formulaire de contact</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Optimisation SEO de base</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Hébergement 1 an inclus</span>
                </li>
              </ul>
              <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                <p className="text-xs text-muted-foreground">
                  <strong className="text-foreground">Idéal pour :</strong> Artistes solo, petites compagnies qui démarrent
                </p>
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full text-base py-6 group-hover:shadow-lg transition-shadow" variant="outline">
                <Link href="#contact">Démarrer avec l&apos;Essentiel</Link>
              </Button>
            </CardFooter>
          </Card>

          {/* Pack Complet - Recommandé */}
          <Card className="feature-card flex flex-col justify-between border-4 border-primary shadow-2xl relative hover:shadow-3xl transition-all duration-300 scale-105 group opacity-0">
            <Badge className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-base px-4 py-1">
              ⭐ Recommandé
            </Badge>
            <CardHeader className="pt-8">
              <CardTitle className="text-3xl font-serif">
                Pack Complet
              </CardTitle>
              <CardDescription className="text-lg mt-2">
                Image Pro & Programmation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-8">
                <span className="text-5xl font-bold text-primary">950-1200€</span>
                <span className="text-muted-foreground"> TTC</span>
              </div>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Site vitrine 3-6 pages</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Design professionnel & SEO avancé</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Galerie photo/vidéo HD</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Calendrier de tournée</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Blog/Actualités intégré</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Nom de domaine inclus</span>
                </li>
              </ul>
              <div className="mt-6 p-4 bg-primary/10 rounded-lg">
                <p className="text-xs text-foreground">
                  <strong>Idéal pour :</strong> Compagnies établies, artistes en tournée, spectacles en diffusion
                </p>
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full text-base py-6 group-hover:shadow-xl transition-shadow">
                <Link href="#contact">Choisir le Pack Complet</Link>
              </Button>
            </CardFooter>
          </Card>

          {/* Pack Premium */}
          <Card className="feature-card flex flex-col justify-between border-2 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group opacity-0">
            <CardHeader>
              <CardTitle className="text-3xl font-serif">
                Pack Premium
              </CardTitle>
              <CardDescription className="text-lg mt-2">
                Diffusion & Visibilité Maximale
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-8">
                <span className="text-4xl font-bold text-primary">Sur devis</span>
                <p className="text-sm text-muted-foreground mt-2">À partir de 1800€ TTC</p>
              </div>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Tout du Pack Complet</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Design sur-mesure unique</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Intégrations personnalisées</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Gestion multi-spectacles</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Maintenance mensuelle incluse</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Support prioritaire 7j/7</span>
                </li>
              </ul>
              <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                <p className="text-xs text-muted-foreground">
                  <strong className="text-foreground">Idéal pour :</strong> Théâtres, producteurs, diffuseurs, grandes compagnies
                </p>
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full text-base py-6 group-hover:shadow-lg transition-shadow" variant="outline">
                <Link href="#contact">Demander un devis Premium</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div className="text-center">
          <PackComparator />
          <p className="mt-8 text-sm text-muted-foreground max-w-2xl mx-auto">
            💡 Tous nos packs incluent : Formation à l&apos;administration, Support technique, Livraison sous 15 jours en moyenne
          </p>
        </div>
      </div>
    </section>
  );
}
