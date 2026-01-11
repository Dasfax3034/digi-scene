"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Mail, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import Link from "next/link";

export function ContactSection() {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-6 text-base px-4 py-2">
              <Sparkles className="size-4 mr-2" />
              Contactez-nous
            </Badge>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
              Parlons de votre projet
            </h2>
            <p className="text-muted-foreground text-lg md:text-xl font-light leading-relaxed max-w-3xl mx-auto">
              Racontez-nous votre univers artistique, nous créerons ensemble la vitrine digitale qui sublimera votre spectacle
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Informations de contact */}
            <div className="lg:col-span-1 space-y-6">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-xl">Nos coordonnées</CardTitle>
                  <CardDescription>
                    Nous sommes là pour vous accompagner
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium text-sm">Email</p>
                      <Link 
                        href={`mailto:${siteConfig.contact.email}`}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        {siteConfig.contact.email}
                      </Link>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium text-sm">Localisation</p>
                      <p className="text-sm text-muted-foreground">
                        {siteConfig.contact.address}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium text-sm">Horaires</p>
                      <p className="text-sm text-muted-foreground">
                        {siteConfig.contact.hours}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 bg-primary/5">
                <CardContent className="p-6">
                  <p className="text-sm text-center">
                    <strong className="text-primary">Réponse sous 48h</strong>
                    <br />
                    <span className="text-muted-foreground">
                      Premier échange gratuit et sans engagement
                    </span>
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Formulaire de contact */}
            <div className="lg:col-span-2">
              <Card className="border-2 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl">Envoyez-nous un message</CardTitle>
                  <CardDescription>
                    Décrivez votre projet et vos besoins, nous reviendrons vers vous rapidement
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
                          className="h-12"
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
                          className="h-12"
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
                        className="h-12"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="type" className="text-sm font-medium">
                        Type de structure *
                      </label>
                      <select
                        id="type"
                        required
                        className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      >
                        <option value="">Sélectionnez...</option>
                        <option value="artiste">Artiste / Musicien solo</option>
                        <option value="compagnie">Compagnie de spectacle</option>
                        <option value="theatre">Théâtre / Salle de spectacle</option>
                        <option value="producteur">Producteur / Diffuseur</option>
                        <option value="festival">Festival / Événement</option>
                        <option value="autre">Autre</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="pack" className="text-sm font-medium">
                        Pack souhaité
                      </label>
                      <select
                        id="pack"
                        className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      >
                        <option value="">Sélectionnez un pack (optionnel)</option>
                        <option value="essentiel">Pack Essentiel (650€)</option>
                        <option value="complet">Pack Complet (950-1200€)</option>
                        <option value="premium">Pack Premium (sur devis)</option>
                        <option value="conseil">J&apos;ai besoin de conseils</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium">
                        Votre message *
                      </label>
                      <Textarea
                        id="message"
                        placeholder="Parlez-nous de votre projet : votre spectacle, vos objectifs, vos besoins spécifiques, votre calendrier..."
                        rows={6}
                        required
                      />
                    </div>
                    <Button type="submit" size="lg" className="w-full text-lg py-6">
                      Envoyer le message
                      <Sparkles className="w-5 h-5 ml-2" />
                    </Button>
                    <p className="text-xs text-center text-muted-foreground">
                      En soumettant ce formulaire, vous acceptez notre{' '}
                      <Link href="/politique-confidentialite" className="underline hover:text-primary">
                        politique de confidentialité
                      </Link>
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
