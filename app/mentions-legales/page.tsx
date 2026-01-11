import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Mentions Légales - DigiScene",
  description: "Mentions légales et informations réglementaires de DigiScene.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function MentionsLegales() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="relative py-16 lg:py-24 bg-muted/30 overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-6">
            <ArrowLeft className="w-4 h-4" />
            Retour à l&apos;accueil
          </Link>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-6">
            Mentions Légales
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl">
            Informations légales et réglementaires concernant DigiScene.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-12">
            {/* 1. Éditeur du site */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                1. Éditeur du site
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  <strong>Raison sociale :</strong> DigiScene Micro-entreprise
                </p>
                <p>
                  <strong>SIRET :</strong> [À compléter]
                </p>
                <p>
                  <strong>Adresse :</strong> Paris, France
                </p>
                <p>
                  <strong>Téléphone :</strong> +33 7 86 41 64 42
                </p>
                <p>
                  <strong>Email :</strong> contact@digi-scene.fr
                </p>
                <p>
                  <strong>Directeur de la publication :</strong> [À compléter]
                </p>
              </div>
            </div>

            {/* 2. Hébergement */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                2. Hébergement
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  <strong>Hébergeur :</strong> Vercel Inc.
                </p>
                <p>
                  <strong>Adresse :</strong> 340 S. Lemon Ave. Walnut, CA 91789, USA
                </p>
                <p>
                  <strong>Site web :</strong>{" "}
                  <Link href="https://vercel.com" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
                    https://vercel.com
                  </Link>
                </p>
              </div>
            </div>

            {/* 3. Propriété intellectuelle */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                3. Propriété intellectuelle
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  L&apos;ensemble du contenu du site DigiScene (textes, images, logos, marques, éléments visuels) est la propriété exclusive de DigiScene ou dûment autorisé.
                </p>
                <p>
                  Toute reproduction, représentation, modification, publication, adaptation du contenu, intégralement ou partiellement, par quelque procédé que ce soit, est interdite sauf accord écrit préalable de DigiScene.
                </p>
              </div>
            </div>

            {/* 4. Responsabilité */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                4. Limitation de responsabilité
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  DigiScene s&apos;efforce de maintenir la disponibilité et l&apos;exactitude des informations du site, mais ne peut garantir l&apos;absence d&apos;erreurs ou d&apos;omissions.
                </p>
                <p>
                  DigiScene ne pourra être tenue responsable des dommages directs ou indirects résultant de l&apos;accès ou de l&apos;utilisation du site, notamment de la perte de données, interruption de service ou autre problème similaire.
                </p>
              </div>
            </div>

            {/* 5. Cookies */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                5. Cookies
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  Le site DigiScene peut utiliser des cookies pour améliorer l&apos;expérience utilisateur. Pour plus d&apos;informations, veuillez consulter notre{" "}
                  <Link href="/cookies" className="text-primary hover:underline">
                    gestion des cookies
                  </Link>
                  .
                </p>
              </div>
            </div>

            {/* 6. Données personnelles */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                6. Données personnelles
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  Les données personnelles collectées via le formulaire de contact sont traitées conformément à notre{" "}
                  <Link href="/politique-confidentialite" className="text-primary hover:underline">
                    politique de confidentialité
                  </Link>
                  .
                </p>
              </div>
            </div>

            {/* 7. Liens externes */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                7. Liens externes
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  DigiScene ne peut être tenue responsable du contenu des sites tiers vers lesquels nous proposons des liens. Ces liens sont fournis uniquement à titre informatif.
                </p>
              </div>
            </div>

            {/* 8. Modification des mentions légales */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                8. Modification des mentions légales
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  DigiScene se réserve le droit de modifier ces mentions légales à tout moment sans préavis. Les modifications seront effectives immédiatement après leur publication.
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-8 border-t border-border">
              <Link href="/">
                <Button className="gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Retour à l&apos;accueil
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
