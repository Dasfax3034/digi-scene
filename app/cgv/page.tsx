import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Conditions Générales de Vente - DigiScene",
  description: "Conditions générales de vente et conditions d'utilisation de DigiScene.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function CGV() {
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
            Conditions Générales de Vente
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl">
            Conditions commerciales et d&apos;utilisation des services DigiScene.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-12">
            {/* 1. Objet */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                1. Objet
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  Les présentes Conditions Générales de Vente (CGV) régissent les relations commerciales entre DigiScene et ses clients pour la création et la maintenance de sites web.
                </p>
              </div>
            </div>

            {/* 2. Services */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                2. Services proposés
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <ul className="list-disc list-inside space-y-2">
                  <li>Création de sites web personnalisés</li>
                  <li>Optimisation SEO</li>
                  <li>Maintenance et support technique</li>
                  <li>Consulting en présence digitale</li>
                  <li>Évolution et mises à jour de sites</li>
                </ul>
              </div>
            </div>

            {/* 3. Commande et devis */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                3. Commande et devis
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  Toute commande doit être précédée d&apos;un devis établi par DigiScene. Le devis est valable 30 jours à compter de sa date d&apos;émission.
                </p>
                <p>
                  La commande est considérée comme acceptée après signature du devis et du contrat de service par le client et DigiScene.
                </p>
              </div>
            </div>

            {/* 4. Tarifs et paiement */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                4. Tarifs et modalités de paiement
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  Les tarifs sont exprimés en euros TTC. DigiScene propose trois packs : Starter, Professional et Premium.
                </p>
                <p>
                  Modalités de paiement :
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Acompte de 50% à la signature du devis</li>
                  <li>Solde de 50% à la livraison du site</li>
                </ul>
                <p>
                  Les paiements acceptés : virement bancaire, carte bancaire, chèque.
                </p>
              </div>
            </div>

            {/* 5. Délais de livraison */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                5. Délais de livraison
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  Les délais de livraison sont indicatifs et dépendent de la complexité du projet et de la réactivité du client pour les validations.
                </p>
                <p>
                  En cas de retard, le client sera informé et les nouvelles dates seront convenues d&apos;un commun accord.
                </p>
              </div>
            </div>

            {/* 6. Responsabilités */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                6. Responsabilités
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  <strong>Responsabilité de DigiScene :</strong> Fournir un site web conformément au cahier des charges convenu, optimisé pour les performances et la sécurité.
                </p>
                <p>
                  <strong>Responsabilité du client :</strong> Fournir tous les contenus, images et informations nécessaires dans les délais convenus.
                </p>
              </div>
            </div>

            {/* 7. Propriété intellectuelle */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                7. Propriété intellectuelle
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  Le site web créé devient propriété du client après complet paiement de la facture. DigiScene conserve les droits sur les éléments de conception générique et la technologie utilisée.
                </p>
                <p>
                  Les contenus fournis par le client (textes, images, logos) restent la propriété du client.
                </p>
              </div>
            </div>

            {/* 8. Modification et maintenance */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                8. Modification et maintenance
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  DigiScene propose des forfaits de maintenance après la livraison. Les modifications hors forfait seront facturées selon les tarifs convenus.
                </p>
              </div>
            </div>

            {/* 9. Annulation et résiliation */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                9. Annulation et résiliation
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  Toute annulation doit être notifiée par écrit. Les frais d&apos;annulation dépendront de l&apos;avancement du projet.
                </p>
              </div>
            </div>

            {/* 10. Confidentialité */}
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                10. Confidentialité
              </h2>
              <div className="text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  DigiScene s&apos;engage à maintenir la confidentialité des informations fournies par le client et à ne pas les divulguer sans autorisation.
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
