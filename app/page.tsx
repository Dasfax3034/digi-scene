"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroSection } from "@/components/home/hero-section";
import { BenefitsSection } from "@/components/home/benefits-section";
import { TargetClients } from "@/components/home/target-clients";
import { StatsSection } from "@/components/home/stats-section";
import { ProcessSection } from "@/components/home/process-section";
import { PackRecommendation } from "@/components/home/pack-recommendation";
import { PortfolioSection } from "@/components/home/portfolio-section";
import { exemples } from "@/lib/exemples";
import { PacksSection } from "@/components/home/packs-section";
import { ContactSection } from "@/components/home/contact-section";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  useEffect(() => {
    // Attendre que l'hydratation soit complète
    const timer = setTimeout(() => {
      // Animation des formes organiques au scroll
      const shapes = document.querySelectorAll(".organic-shape");
      shapes.forEach((shape, index) => {
        gsap.to(shape, {
          y: index % 2 === 0 ? -30 : 30,
          rotation: index % 2 === 0 ? 5 : -5,
          scrollTrigger: {
            trigger: shape,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      });

      // Animation des cartes au scroll
      const cards = document.querySelectorAll(".feature-card");
      cards.forEach((card) => {
        gsap.fromTo(card,
          {
            opacity: 0,
            y: 60,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              once: true,
            },
          }
        );
      });
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Section Hero */}
      <HeroSection />

      {/* Section Bénéfices */}
      <BenefitsSection />

      {/* Section Pour Qui */}
      <TargetClients />

      {/* Section Statistiques */}
      <StatsSection />

      {/* Section Portfolio - Mise en avant ! */}
      <PortfolioSection items={exemples} />

      {/* Section Recommandation de Pack */}
      <PackRecommendation />

      {/* Section Packs Détaillés */}
      <PacksSection />

      {/* Section Processus */}
      <ProcessSection />

      {/* Section Contact */}
      <ContactSection />
    </div>
  );
}
