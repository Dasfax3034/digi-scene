"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Sparkles, ArrowRight, Eye } from "lucide-react";
import { 
  OrganicBlob1, 
  OrganicBlob3, 
  OrganicBlob5 
} from "@/components/organic-shapes";

export function HeroSection() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Utiliser un timeout pour éviter les problèmes d'hydratation
    const timer = setTimeout(() => {
      if (titleRef.current) {
        gsap.fromTo(titleRef.current, 
          {
            opacity: 0,
            y: 50,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "power3.out",
          }
        );
      }
      if (subtitleRef.current) {
        gsap.fromTo(subtitleRef.current,
          {
            opacity: 0,
            y: 30,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
            delay: 0.3,
          }
        );
      }
      if (buttonsRef.current) {
        gsap.fromTo(buttonsRef.current.children,
          {
            opacity: 0,
            y: 20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "back.out(1.7)",
            delay: 0.6,
          }
        );
      }
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="accueil"
      className="relative min-h-56 md:min-h-screen flex items-center justify-center pt-20 lg:pt-24 overflow-hidden"
    >
      <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-background to-accent/5 -z-10" />
      
      <OrganicBlob1 className="organic-shape absolute top-10 right-10 w-[400px] h-[400px] lg:w-[600px] lg:h-[600px] text-primary/8 -translate-y-1/4 translate-x-1/4" />
      <OrganicBlob3 className="organic-shape absolute bottom-0 left-0 w-[500px] h-[500px] lg:w-[700px] lg:h-[700px] text-accent/8 translate-y-1/4 -translate-x-1/4" />
      <OrganicBlob5 className="organic-shape absolute top-1/2 left-1/3 w-[300px] h-[300px] lg:w-[400px] lg:h-[400px] text-secondary/6" />

      <div className="container mx-auto px-4 lg:px-8 text-center relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-center mb-8">
            <Badge variant="outline" className="text-base px-6 py-2 gap-2">
              <Sparkles className="size-4" />
              Agence web spécialisée arts vivant
            </Badge>
          </div>
          <h1
            ref={titleRef}
            className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-serif font-bold text-foreground mb-8 tracking-tight leading-[1.1] opacity-0"
          >
            Votre entreprise mérite
            <br />
            <span className="text-primary relative inline-block">
              une scène digitale
              <Sparkles className="absolute -top-4 -right-8 w-8 h-8 text-accent animate-pulse" />
            </span>
          </h1>
          <p
            ref={subtitleRef}
            className="text-xl md:text-2xl lg:text-3xl text-muted-foreground mb-16 max-w-4xl mx-auto font-light leading-relaxed opacity-0"
          >
            Sites web élégants et performants conçus pour les compagnies, théâtres, artistes,
            <br className="hidden md:block" />
            producteurs et diffuseurs du spectacle vivant
          </p>
          <div
            ref={buttonsRef}
            className="flex flex-col sm:flex-row gap-6 justify-center *:opacity-0"
          >
            <Button
              asChild
              size="lg"
              className="text-lg px-10 py-7 shadow-xl hover:shadow-2xl transition-all duration-300 group"
            >
              <Link href="#packs" className="flex items-center gap-2">
                Découvrir nos solutions
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-lg px-10 py-7 group"
            >
              <Link href="#portfolio" className="flex items-center gap-2">
                Voir nos réalisations
                <Eye className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
