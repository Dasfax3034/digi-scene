"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const stats = [
  {
    value: 10,
    suffix: "+",
    label: "Sites créés",
    description: "Pour les arts vivant"
  },
  {
    value: 100,
    suffix: "%",
    label: "Clients satisfaits",
    description: "Recommandent nos services"
  },
  {
    value: 3,
    suffix: "x",
    label: "Visibilité augmentée",
    description: "En moyenne après 6 mois"
  },
  {
    value: 15,
    suffix: " jours",
    label: "Délai moyen",
    description: "De la conception à la mise en ligne"
  }
];

export function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!sectionRef.current || hasAnimated) return;

    const counters = sectionRef.current.querySelectorAll('.stat-value');
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            counters.forEach((counter) => {
              const target = parseInt(counter.getAttribute('data-target') || '0');
              const duration = 2;
              
              gsap.to(counter, {
                innerHTML: target,
                duration: duration,
                ease: "power2.out",
                snap: { innerHTML: 1 },
                onUpdate: function() {
                  const value = Math.ceil(this.targets()[0].innerHTML);
                  counter.innerHTML = value.toString();
                }
              });
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section ref={sectionRef} className="py-24 lg:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
            Notre impact en chiffres
          </h2>
          <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
            Des résultats concrets pour le spectacle vivant
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="mb-4">
                <span 
                  className="stat-value text-5xl md:text-6xl lg:text-7xl font-bold"
                  data-target={stat.value}
                >
                  0
                </span>
                <span className="text-5xl md:text-6xl lg:text-7xl font-bold">
                  {stat.suffix}
                </span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-2">
                {stat.label}
              </h3>
              <p className="text-sm md:text-base opacity-80">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
