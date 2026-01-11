"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

export interface PortfolioItem {
  title: string;
  description: string;
  image: string;
  link: string;
  category: string;
  results?: {
    label: string;
    value: string;
  }[];
  tags: string[];
}

interface PortfolioSectionProps {
  items: PortfolioItem[];
}

export function PortfolioSection({ items }: PortfolioSectionProps) {
  return (
    <section id="portfolio" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 text-base px-4 py-2">
            Nos réalisations
          </Badge>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
            Ils nous ont fait confiance
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            Des sites web qui transforment la présence digitale du spectacle vivant
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-7xl mx-auto">
          {items.map((item, index) => (
            <Card 
              key={index}
              className="feature-card py-0 group overflow-hidden hover:shadow-2xl transition-all duration-500 border-2 hover:border-primary/50 opacity-0"
            >
              <CardContent className="p-0">
                <div className="relative aspect-video overflow-hidden bg-muted">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Badge className="absolute top-4 left-4 bg-primary/90 backdrop-blur-sm">
                    {item.category}
                  </Badge>
                </div>
                
                <div className="p-6 md:p-8">
                  <h3 className="text-2xl md:text-3xl font-serif font-bold mb-3 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {item.description}
                  </p>

                  {item.results && item.results.length > 0 && (
                    <div className="mb-6 grid grid-cols-3 gap-4 p-4 bg-muted/50 rounded-lg">
                      {item.results.map((result, idx) => (
                        <div key={idx} className="text-center">
                          <div className="text-2xl font-bold text-primary mb-1">
                            {result.value}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {result.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2 mb-6">
                    {item.tags.map((tag, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <Button asChild className="w-full group/btn">
                    <Link href={item.link} target="_blank" rel="noopener noreferrer">
                      Visiter le site
                      <ExternalLink className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-6">
            Et bien d&apos;autres projets pour le spectacle vivant...
          </p>
          <Button asChild size="lg" variant="outline">
            <Link href="#contact">
              Discutons de votre projet
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
