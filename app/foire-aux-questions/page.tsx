"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

// Cette page utilise des données côté client, donc on va créer une version SSG
export default function FAQ() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const faqItems = [
    {
      question: "Qu'est-ce que DigiScene ?",
      answer:
        "DigiScene est une agence web spécialisée dans la création de sites web élégants et performants pour les compagnies de théâtre, les artistes et les diffuseurs du spectacle vivant. Nous transformons votre vision en une présence digitale captivante.",
    },
    {
      question: "Quel est le processus de création d'un site ?",
      answer:
        "Notre processus comporte plusieurs étapes : consultation initiale, audit et stratégie, design et maquettage, développement, tests, optimisation et livraison. Nous vous tenons informés à chaque étape et intégrons vos retours.",
    },
    {
      question: "Combien de temps faut-il pour créer un site ?",
      answer:
        "Le délai dépend de la complexité du projet et du pack choisi. En général, un site Starter prend 4-6 semaines, un Professional 8-12 semaines, et un Premium 12-16 semaines.",
    },
    {
      question: "Quels sont les trois packs proposés ?",
      answer:
        "Nous proposons trois packs : Starter (site vitrine basique optimisé SEO), Professional (site complet avec galerie multimédia et formulaires), et Premium (solution sur mesure avec intégrations avancées et animations).",
    },
    {
      question: "Le site sera-t-il optimisé pour les mobiles ?",
      answer:
        "Absolument ! Tous nos sites sont entièrement responsifs et optimisés pour fonctionner parfaitement sur tous les appareils : desktop, tablette et mobile.",
    },
    {
      question: "Fournissez-vous du support après le lancement ?",
      answer:
        "Oui, nous proposons des forfaits de maintenance et de support technique après la livraison. Vous pouvez choisir un forfait adapté à vos besoins.",
    },
    {
      question: "Pouvez-vous m'aider à mettre à jour le contenu du site ?",
      answer:
        "Bien sûr ! Nous formons nos clients et pouvons également gérer les mises à jour pour vous. Des services de gestion de contenu sont disponibles selon votre pack.",
    },
    {
      question: "Comment fonctionne l'optimisation SEO ?",
      answer:
        "Nous optimisons votre site pour les moteurs de recherche en utilisant des techniques on-page (balises, structure, contenu) et off-page. Cela aide votre site à mieux se classer dans les résultats de recherche.",
    },
    {
      question: "Puis-je ajouter une boutique en ligne ?",
      answer:
        "Oui, les packs Professional et Premium peuvent inclure une boutique en ligne. Contactez-nous pour discuter de vos besoins spécifiques.",
    },
    {
      question: "Qui reste propriétaire du site après la livraison ?",
      answer:
        "Vous restez propriétaire à 100% de votre site une fois le projet payé. Vous avez le contrôle complet et pouvez le déplacer ou le modifier à tout moment.",
    },
    {
      question: "Quel type d'hébergement utilisez-vous ?",
      answer:
        "Nous utilisons Vercel, une plateforme d'hébergement ultra-performante et sécurisée. Elle garantit une disponibilité et une vitesse optimales pour votre site.",
    },
    {
      question: "Proposez-vous des services de marketing digital ?",
      answer:
        "Actuellement, nous nous concentrons sur la création et l'optimisation de sites web. Pour le marketing digital, nous pouvons vous recommander des partenaires de confiance.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="relative py-16 lg:py-24 bg-muted/30 overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour à l'accueil
          </Link>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-6">
            Foire aux Questions
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl">
            Trouvez les réponses aux questions les plus fréquemment posées sur nos services.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {/* FAQ Items */}
            <div className="space-y-4">
              {faqItems.map((item, index) => (
                <div
                  key={index}
                  className="border border-border rounded-lg overflow-hidden bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-colors"
                >
                  <button
                    onClick={() => toggleItem(index)}
                    className="w-full px-6 py-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
                  >
                    <h3 className="text-lg font-serif font-bold text-foreground text-left">
                      {item.question}
                    </h3>
                    <ChevronDown
                      className={`w-5 h-5 text-primary shrink-0 transition-transform duration-300 ${
                        openItems.includes(index) ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {openItems.includes(index) && (
                    <div className="px-6 py-4 border-t border-border/50 bg-muted/20">
                      <p className="text-muted-foreground leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Additional Section */}
            <div className="mt-16 p-8 bg-linear-to-br from-primary/5 to-accent/5 rounded-lg border border-primary/20">
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">
                Vous n'avez pas trouvé votre réponse ?
              </h2>
              <p className="text-muted-foreground mb-6">
                N'hésitez pas à nous contacter directement. Nous sommes là pour répondre à toutes vos questions.
              </p>
              <Link href="#contact">
                <Button>Nous contacter</Button>
              </Link>
            </div>

            {/* CTA */}
            <div className="pt-8 border-t border-border mt-16">
              <Link href="/">
                <Button className="gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Retour à l'accueil
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
