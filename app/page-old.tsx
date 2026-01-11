"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { exemples } from "@/lib/exemples";
import { PackComparator } from "@/components/pack-comparator";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { 
  Sparkles, 
  Palette, 
  TrendingUp, 
  Eye, 
  Zap, 
  Target, 
  Heart, 
  Award,
  ArrowRight,
  CheckCircle2,
  ExternalLink
} from "lucide-react";
import { 
  OrganicBlob1, 
  OrganicBlob2, 
  OrganicBlob3, 
  OrganicBlob4,
  OrganicBlob5 
} from "@/components/organic-shapes";
import Image from "next/image";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll("section[id]").forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (titleRef.current) {
      gsap.from(titleRef.current, {
        opacity: 0,
        y: 50,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.2,
      });
    }
    if (subtitleRef.current) {
      gsap.from(subtitleRef.current, {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: "power2.out",
        delay: 0.5,
      });
    }
    if (buttonsRef.current) {
      gsap.from(buttonsRef.current.children, {
        opacity: 0,
        y: 20,
        duration: 0.8,
        stagger: 0.2,
        ease: "back.out(1.7)",
        delay: 0.8,
      });
    }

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

    const cards = document.querySelectorAll(".feature-card");
    cards.forEach((card) => {
      gsap.from(card, {
        opacity: 0,
        y: 60,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          once: true,
        },
      });
    });
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        id="accueil"
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center pt-20 lg:pt-24 overflow-hidden"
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
                Création de sites web pour le spectacle vivant
              </Badge>
            </div>
            <h1
              ref={titleRef}
              className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-serif font-bold text-foreground mb-8 tracking-tight leading-[1.1]"
            >
              Vous méritez
              <br />
              <span className="text-primary relative inline-block">
                un site à la hauteur
                <Sparkles className="absolute -top-4 -right-8 w-8 h-8 text-accent animate-pulse" />
              </span>
            </h1>
            <p
              ref={subtitleRef}
              className="text-xl md:text-2xl lg:text-3xl text-muted-foreground mb-16 max-w-4xl mx-auto font-light leading-relaxed"
            >
              Sites web élégants et performants pensés pour la diffusion, les spectacles, les artistes,
              <br className="hidden md:block" />
              les programmateurs, les diffuseurs et votre visibilité
            </p>
            <div
              ref={buttonsRef}
              className="flex flex-col sm:flex-row gap-6 justify-center"
            >
              <Button
                asChild
                size="lg"
                className="text-lg px-10 py-7 shadow-xl hover:shadow-2xl transition-all duration-300 group"
              >
                <Link href="#packs" className="flex items-center gap-2">
                  Découvrez nos formules
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="text-lg px-10 py-7 group"
              >
                <Link href="#exemples" className="flex items-center gap-2">
                  Voir des réalisations
                  <Eye className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Section */}
      <section
        id="pourquoi"
        className={`relative py-24 lg:py-32 bg-muted/30 overflow-hidden transition-all duration-1000 ${
          visibleSections.has("pourquoi")
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        <OrganicBlob2 className="organic-shape absolute top-0 left-10 w-[400px] h-[400px] text-secondary/5 -translate-y-1/2" />
        <OrganicBlob4 className="organic-shape absolute bottom-0 right-0 w-[500px] h-[500px] text-primary/5 translate-y-1/3" />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="text-center mb-16 lg:mb-20">
            <Badge variant="outline" className="mb-6 text-base px-4 py-2">
              <Target className="size-4 mr-2" />
              L&apos;importance d&apos;une présence digitale
            </Badge>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
              Pourquoi un site professionnel change tout
            </h2>
            <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto font-light leading-relaxed">
              Dans l&apos;univers du spectacle vivant, votre présence en ligne est
              le premier acte de votre histoire
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto">
            <Card className="feature-card text-center border-2 hover:shadow-2xl hover:scale-105 hover:border-primary/50 transition-all duration-500 bg-card/50 backdrop-blur-sm group">
              <CardHeader>
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                  <Award className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-2xl md:text-3xl mb-4">
                  Être crédible auprès des autres professionnels
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                  Présentez votre travail artistique avec des visuels impactants
                  et une navigation claire
                </p>
              </CardContent>
            </Card>

            <Card className="feature-card text-center border-2 hover:shadow-2xl hover:scale-105 hover:border-primary/50 transition-all duration-500 bg-card/50 backdrop-blur-sm group">
              <CardHeader>
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                  <TrendingUp className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-2xl md:text-3xl mb-4">
                  Attirer des programmateurs et gagner en visibilité
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                  Un outil de diffusion professionnel pour séduire les décideurs
                  culturels
                </p>
              </CardContent>
            </Card>

            <Card className="feature-card text-center border-2 hover:shadow-2xl hover:scale-105 hover:border-primary/50 transition-all duration-500 bg-card/50 backdrop-blur-sm group">
              <CardHeader>
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                  <Zap className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-2xl md:text-3xl mb-4">
                  Un lien simple à partager
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                  Partagez facilement votre univers artistique avec un seul lien
                  mémorable
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Work With Us Section */}
      <section
        id="travailler-avec-nous"
        className={`relative py-24 lg:py-32 bg-background overflow-hidden transition-all duration-1000 ${
          visibleSections.has("travailler-avec-nous")
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        <OrganicBlob3 className="organic-shape absolute top-1/4 right-0 w-[450px] h-[450px] text-accent/6 translate-x-1/3" />
        <OrganicBlob1 className="organic-shape absolute bottom-0 left-10 w-[400px] h-[400px] text-primary/5 translate-y-1/4" />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="text-center mb-16 lg:mb-20">
            <Badge variant="outline" className="mb-6 text-base px-4 py-2">
              <Heart className="size-4 mr-2" />
              Notre savoir-faire
            </Badge>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
              Pourquoi travailler avec nous
            </h2>
            <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto font-light italic leading-relaxed">
              Parce que nous comprenons l&apos;âme du spectacle vivant et
              traduisons votre vision en une expérience digitale captivante
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-7xl mx-auto">
            <Card className="feature-card border-2 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 bg-linear-to-br from-primary/5 to-accent/5 group">
              <CardHeader>
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Eye className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl">Vision artistique</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Nous saisissons l&apos;essence de votre démarche pour la
                  sublimer en ligne
                </p>
              </CardContent>
            </Card>

            <Card className="feature-card border-2 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 bg-linear-to-br from-accent/5 to-secondary/5 group">
              <CardHeader>
                <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Zap className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl">Réactivité</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Votre projet avance à votre rythme, avec notre accompagnement
                  constant
                </p>
              </CardContent>
            </Card>

            <Card className="feature-card border-2 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 bg-linear-to-br from-secondary/5 to-muted/5 group">
              <CardHeader>
                <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Palette className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl">Sur-mesure</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Votre projet est unique, nous essayons de faire une vitrine
                  qui lui correspond
                </p>
              </CardContent>
            </Card>

            <Card className="feature-card border-2 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 bg-linear-to-br from-muted/5 to-primary/5 group">
              <CardHeader>
                <div className="w-16 h-16 rounded-full bg-muted/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Heart className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl">Passion partagée</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Le spectacle vivant est notre terrain de jeu et notre passion
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Packs Section */}
      <section
        id="packs"
        className={`relative py-24 lg:py-32 bg-muted/20 overflow-hidden transition-all duration-1000 ${
          visibleSections.has("packs")
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        <OrganicBlob2 className="organic-shape absolute top-1/4 right-0 w-[450px] h-[450px] text-primary/5 translate-x-1/2" />
        <OrganicBlob5 className="organic-shape absolute bottom-1/4 left-0 w-[400px] h-[400px] text-accent/5 -translate-x-1/2" />
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="text-center mb-16 lg:mb-20">
            <Badge variant="outline" className="mb-6 text-base px-4 py-2">
              <Sparkles className="size-4 mr-2" />
              Nos offres
            </Badge>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
              Nos Packs
            </h2>
            <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto font-light leading-relaxed">
              Des solutions pensées pour chaque étape de votre développement
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto mb-12">
            <Card className="feature-card justify-between border-2 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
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
                  <span className="text-5xl font-bold text-primary">À partir de 650€</span>
                  <span className="text-muted-foreground"> TTC</span>
                </div>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>Site vitrine 1-3 pages</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>Design responsive</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>SEO de base</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>Hébergement 1 an inclus</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full text-base py-6 group-hover:shadow-lg transition-shadow" variant="outline">
                  <Link href="#contact">Je veux exister en ligne</Link>
                </Button>
              </CardFooter>
            </Card>

            <Card className="feature-card justify-between border-4 border-primary shadow-2xl relative hover:shadow-3xl transition-all duration-300 scale-105 group">
              <Badge className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-base px-4 py-1">
                Recommandé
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
                  <span className="text-5xl font-bold text-primary">950–1200€</span>
                  <span className="text-muted-foreground"> TTC</span>
                </div>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>Site vitrine 3-6 pages</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>Design pro & SEO avancé</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>Galerie photo/vidéo</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>Calendrier de tournée</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>Blog/Actualités</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full text-base py-6 group-hover:shadow-xl transition-shadow">
                  <Link href="#contact">Je veux convaincre</Link>
                </Button>
              </CardFooter>
            </Card>

            <Card className="feature-card justify-between border-2 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
              <CardHeader>
                <CardTitle className="text-3xl font-serif">
                  Pack Premium
                </CardTitle>
                <CardDescription className="text-lg mt-2">
                  Diffusion & Visibilité
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-8">
                  <span className="text-5xl font-bold text-primary">Sur devis</span>
                </div>
                <ul className="space-y-3 text-sm text-muted-foreground">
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
                    <span>Maintenance incluse</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>Support prioritaire</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full text-base py-6 group-hover:shadow-lg transition-shadow" variant="outline">
                  <Link href="#contact">Je veux rayonner</Link>
                </Button>
              </CardFooter>
            </Card>
          </div>

          <div className="text-center">
            <PackComparator />
          </div>
        </div>
      </section>

      {/* Examples Section */}
      <section
        id="exemples"
        className={`relative py-24 lg:py-32 bg-background overflow-hidden transition-all duration-1000 ${
          visibleSections.has("exemples")
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        <OrganicBlob4 className="organic-shape absolute top-0 left-1/3 w-[400px] h-[400px] text-secondary/5 -translate-y-1/2" />
        <OrganicBlob1 className="organic-shape absolute bottom-0 right-1/4 w-[500px] h-[500px] text-primary/5 translate-y-1/3" />
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="text-center mb-16 lg:mb-20">
            <Badge variant="outline" className="mb-6 text-base px-4 py-2">
              <Eye className="size-4 mr-2" />
              Portfolio
            </Badge>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
              Nos Réalisations
            </h2>
            <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto font-light italic leading-relaxed">
              Découvrez comment nous avons transformé la présence digitale
              d&apos;autres entreprises du spectacle vivant
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto mb-16">
            {exemples.map((exemple, index) => (
              <Card key={index} className="pt-0 feature-card justify-between overflow-hidden border-2 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group">
                <div className="relative h-64 overflow-hidden bg-muted">
                  <Image src={exemple.image} alt={exemple.title} layout="fill" objectFit="cover" />
                  <div className="absolute inset-0 flex items-center justify-center z-20">
                    <Badge className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-base px-4 py-2">
                      Voir le site
                      <ExternalLink className="size-4 ml-2" />
                    </Badge>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{exemple.title}</CardTitle>
                  <CardDescription>{exemple.description}</CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button asChild variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Link href={exemple.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                      Découvrir
                      <ExternalLink className="size-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <p className="text-muted-foreground text-lg mb-8 italic">
              Prêt à rejoindre nos clients satisfaits ?
            </p>
            <Button asChild size="lg" className="text-lg px-10 py-7">
              <Link href="#contact">Lançons votre projet</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className={`py-24 lg:py-32 bg-muted/30 transition-all duration-1000 ${
          visibleSections.has("contact")
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-6 text-base px-4 py-2">
                <Sparkles className="size-4 mr-2" />
                Contactez-nous
              </Badge>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
                Parlons de votre projet
              </h2>
              <p className="text-muted-foreground text-lg md:text-xl font-light leading-relaxed">
                Racontez-nous votre univers, nous créerons ensemble la vitrine
                qui lui correspond
              </p>
            </div>

            <Card className="border-2 shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl">Formulaire de contact</CardTitle>
                <CardDescription>
                  Nous vous répondrons sous 48h
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="nom" className="text-sm font-medium">
                        Nom / Compagnie *
                      </label>
                      <Input
                        id="nom"
                        placeholder="Votre nom ou nom de compagnie"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">
                        Email *
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="votre@email.com"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="telephone" className="text-sm font-medium">
                      Téléphone
                    </label>
                    <Input
                      id="telephone"
                      type="tel"
                      placeholder="+33 6 12 34 56 78"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="pack" className="text-sm font-medium">
                      Pack souhaité
                    </label>
                    <select
                      id="pack"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <option value="">Sélectionnez un pack</option>
                      <option value="essentiel">Pack Essentiel</option>
                      <option value="complet">Pack Complet</option>
                      <option value="premium">Pack Premium</option>
                      <option value="autre">Pas sûr / Autre demande</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">
                      Votre message *
                    </label>
                    <Textarea
                      id="message"
                      placeholder="Parlez-nous de votre projet, votre spectacle, vos besoins..."
                      rows={6}
                      required
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full text-lg py-6">
                    Envoyer le message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
