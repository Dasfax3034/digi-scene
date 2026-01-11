import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Gestion des Cookies - DigiScene",
  description: "Gestion des cookies et consentements chez DigiScene.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function Cookies() {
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
            Gestion des Cookies
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl">
            Comprenez comment nous utilisons les cookies et gérez vos préférences.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-12">
            {/* 1. Qu&apos;est-ce qu&apos;un cookie */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                1. Qu&apos;est-ce qu&apos;un cookie ?
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  Un cookie est un fichier texte stocké sur votre navigateur qui enregistre des informations sur votre visite et vos préférences. Les cookies nous aident à améliorer votre expérience sur notre site.
                </p>
              </div>
            </div>

            {/* 2. Types de cookies */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                2. Types de cookies utilisés
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  <strong>Cookies essentiels :</strong> Nécessaires au fonctionnement du site (authentification, préférences de langue).
                </p>
                <p>
                  <strong>Cookies d&apos;analyse :</strong> Nous aident à comprendre comment vous utilisez le site via des outils comme Google Analytics.
                </p>
                <p>
                  <strong>Cookies de marketing :</strong> Utilisés pour afficher des contenus pertinents et mesurer l&apos;efficacité des campagnes.
                </p>
                <p>
                  <strong>Cookies de réseaux sociaux :</strong> Permettent l&apos;intégration avec les plateformes sociales.
                </p>
              </div>
            </div>

            {/* 3. Consentement */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                3. Consentement aux cookies
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  Avant d&apos;installer des cookies non essentiels, nous demandons votre consentement explicite. Vous pouvez modifier vos préférences à tout moment.
                </p>
              </div>
            </div>

            {/* 4. Cookies essentiels */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                4. Cookies essentiels (toujours activés)
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  Ces cookies sont indispensables au fonctionnement du site et ne peuvent pas être désactivés :
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Session ID</li>
                  <li>Préférences utilisateur</li>
                  <li>Sécurité CSRF</li>
                </ul>
              </div>
            </div>

            {/* 5. Cookies d&apos;analyse */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                5. Cookies d&apos;analyse
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  Nous utilisons Google Analytics pour analyser le comportement des visiteurs, ce qui nous aide à améliorer l&apos;expérience utilisateur. Ces données sont anonymisées.
                </p>
              </div>
            </div>

            {/* 6. Cookies tiers */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                6. Cookies de tiers
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  Certains cookies peuvent être installés par des tiers (Google, LinkedIn, Facebook) pour le remarketing et la mesure de publicités. Vous pouvez les désactiver via vos préférences.
                </p>
              </div>
            </div>

            {/* 7. Contrôler les cookies */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                7. Comment contrôler les cookies
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  <strong>Via notre site :</strong> Utilisez notre banneau de consentement pour gérer vos préférences de cookies.
                </p>
                <p>
                  <strong>Via votre navigateur :</strong> Vous pouvez accepter, rejeter ou supprimer les cookies via les paramètres de votre navigateur. Consultez l&apos;aide de votre navigateur pour plus d&apos;informations.
                </p>
              </div>
            </div>

            {/* 8. Durée de stockage */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                8. Durée de stockage
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  Les cookies essentiels sont conservés pendant la session. Les cookies d&apos;analyse et de marketing sont généralement stockés pendant 13 mois.
                </p>
              </div>
            </div>

            {/* 9. Vos droits */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                9. Vos droits
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  Vous avez le droit de contrôler l&apos;utilisation des cookies. En refusant les cookies non essentiels, le site restera fonctionnel mais certaines fonctionnalités personnalisées pourront être limitées.
                </p>
              </div>
            </div>

            {/* 10. Contact */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                10. Questions sur les cookies
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  Pour toute question concernant cette politique des cookies, contactez-nous à contact@digi-scene.fr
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
