import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Politique de Confidentialité - DigiScene",
  description: "Politique de confidentialité et protection des données personnelles chez DigiScene.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function PolitiqueConfidentialite() {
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
            Politique de Confidentialité
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl">
            Découvrez comment DigiScene protège vos données personnelles.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-12">
            {/* 1. Introduction */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                1. Introduction
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  DigiScene s&apos;engage à respecter la confidentialité de vos données personnelles conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi informatique et libertés.
                </p>
              </div>
            </div>

            {/* 2. Collecte de données */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                2. Collecte de données personnelles
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  Nous collectons les données suivantes :
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Nom et prénom</li>
                  <li>Adresse email</li>
                  <li>Téléphone</li>
                  <li>Nom de l&apos;entreprise/organisation</li>
                  <li>Adresse postale</li>
                  <li>Données relatives aux services demandés</li>
                </ul>
                <p>
                  Ces données sont collectées via le formulaire de contact et au cours de nos échanges.
                </p>
              </div>
            </div>

            {/* 3. Utilisation des données */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                3. Utilisation de vos données
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  Vos données sont utilisées pour :
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Traiter votre demande et vous fournir les services demandés</li>
                  <li>Communiquer avec vous concernant votre projet</li>
                  <li>Envoyer des factures et reçus</li>
                  <li>Améliorer nos services</li>
                  <li>Respecter nos obligations légales</li>
                </ul>
              </div>
            </div>

            {/* 4. Partage des données */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                4. Partage des données
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  Vos données ne sont jamais vendues à des tiers. Elles peuvent être partagées avec :
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Nos prestataires (hébergeurs, services de paiement)</li>
                  <li>Les autorités légales si nécessaire</li>
                </ul>
              </div>
            </div>

            {/* 5. Sécurité des données */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                5. Sécurité des données
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  DigiScene met en place des mesures de sécurité appropriées pour protéger vos données personnelles contre l&apos;accès non autorisé et la divulgation.
                </p>
                <p>
                  Nous utilisons le chiffrement SSL/TLS pour sécuriser les transmissions de données.
                </p>
              </div>
            </div>

            {/* 6. Droits des utilisateurs */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                6. Vos droits
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  Conformément au RGPD, vous disposez des droits suivants :
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Droit d&apos;accès à vos données</li>
                  <li>Droit de rectification</li>
                  <li>Droit à l&apos;effacement (&quot;droit à l&apos;oubli&quot;)</li>
                  <li>Droit à la limitation du traitement</li>
                  <li>Droit à la portabilité des données</li>
                  <li>Droit d&apos;opposition</li>
                </ul>
                <p>
                  Pour exercer ces droits, contactez-nous à contact@digi-scene.fr
                </p>
              </div>
            </div>

            {/* 7. Conservation des données */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                7. Durée de conservation
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  Les données personnelles sont conservées pendant la durée nécessaire à la fourniture des services et conformément aux obligations légales (notamment obligations comptables et fiscales).
                </p>
              </div>
            </div>

            {/* 8. Cookies */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                8. Cookies
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  Notre site utilise des cookies. Pour plus d&apos;informations, veuillez consulter notre{" "}
                  <Link href="/cookies" className="text-primary hover:underline">
                    politique des cookies
                  </Link>
                  .
                </p>
              </div>
            </div>

            {/* 9. Modifications */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                9. Modifications de cette politique
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  DigiScene peut modifier cette politique de confidentialité à tout moment. Les modifications seront publiées sur cette page avec une date de mise à jour.
                </p>
              </div>
            </div>

            {/* 10. Contact */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                10. Nous contacter
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  Pour toute question concernant cette politique de confidentialité ou vos données personnelles :
                </p>
                <p>
                  Email: contact@digi-scene.fr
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
