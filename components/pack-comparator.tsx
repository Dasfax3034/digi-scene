"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { useMediaQuery } from "@/hooks/use-media-query";

const packDetails = {
  essentiel: {
    name: "Pack Essentiel",
    subtitle: "Exister & Être trouvable",
    price: "À partir de 650€ TTC",
    features: [
      { name: "Site vitrine 1-3 pages", included: true, note: "" },
      { name: "Design responsive (mobile/tablette/desktop)", included: true, note: "" },
      { name: "Formulaire de contact", included: true, note: "" },
      { name: "Optimisation SEO de base", included: true, note: "" },
      { name: "Hébergement 1 an inclus", included: true, note: "" },
      { name: "Nom de domaine", included: false, note: "En option" },
      { name: "Galerie photo/vidéo", included: false, note: "" },
      { name: "Calendrier de tournée", included: false, note: "" },
      { name: "Blog/Actualités", included: false, note: "" },
      { name: "Maintenance mensuelle", included: false, note: "" },
    ],
  },
  complet: {
    name: "Pack Complet",
    subtitle: "Image Pro & Programmation",
    price: "950–1200€ TTC",
    features: [
      { name: "Site vitrine 3-6 pages", included: true, note: "" },
      { name: "Design responsive (mobile/tablette/desktop)", included: true, note: "" },
      { name: "Formulaire de contact avancé", included: true, note: "" },
      { name: "Optimisation SEO avancée", included: true, note: "" },
      { name: "Hébergement 1 an inclus", included: true, note: "" },
      { name: "Nom de domaine inclus", included: true, note: "" },
      { name: "Galerie photo/vidéo", included: true, note: "" },
      { name: "Calendrier de tournée", included: true, note: "" },
      { name: "Blog/Actualités", included: true, note: "" },
      { name: "Maintenance mensuelle", included: false, note: "En option" },
    ],
  },
  premium: {
    name: "Pack Premium",
    subtitle: "Diffusion & Visibilité",
    price: "Sur devis",
    features: [
      { name: "Site vitrine illimité", included: true, note: "" },
      { name: "Design sur-mesure unique", included: true, note: "" },
      { name: "Formulaire de contact avancé", included: true, note: "" },
      { name: "Optimisation SEO premium", included: true, note: "" },
      { name: "Hébergement 1 an inclus", included: true, note: "" },
      { name: "Nom de domaine inclus", included: true, note: "" },
      { name: "Galerie photo/vidéo avancée", included: true, note: "" },
      { name: "Calendrier de tournée interactif", included: true, note: "" },
      { name: "Blog/Actualités", included: true, note: "" },
      { name: "Maintenance mensuelle incluse", included: true, note: "" },
      { name: "Intégrations personnalisées", included: true, note: "" },
      { name: "Support prioritaire", included: true, note: "" },
    ],
  },
};

function PackComparatorContent() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
      {Object.entries(packDetails).map(([key, pack]) => (
        <div
          key={key}
          className={`border-2 rounded-lg p-4 lg:p-6 ${
            key === "complet"
              ? "border-primary bg-primary/5"
              : "border-border"
          }`}
        >
          <div className="mb-6">
            <h3 className="text-xl lg:text-2xl font-serif font-bold mb-2">
              {pack.name}
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              {pack.subtitle}
            </p>
            <p className="text-2xl lg:text-3xl font-bold text-primary">
              {pack.price}
            </p>
          </div>

          <div className="space-y-3">
            {pack.features.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-2">
                {feature.included ? (
                  <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                ) : (
                  <X className="w-5 h-5 text-muted-foreground/40 shrink-0 mt-0.5" />
                )}
                <span
                  className={`text-sm ${
                    feature.included
                      ? "text-foreground"
                      : "text-muted-foreground/60"
                  }`}
                >
                  {feature.name}
                  {feature.note && (
                    <span className="text-xs italic ml-1">
                      ({feature.note})
                    </span>
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function PackComparator() {
  const [open, setOpen] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 768px)");

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button size="lg" variant="outline" className="text-lg px-8 py-6">
            Comparer les packs en détail
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-7xl! max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-3xl font-serif">
              Comparatif détaillé des packs
            </DialogTitle>
            <DialogDescription>
              Trouvez la formule qui correspond le mieux à vos besoins
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <PackComparatorContent />
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <Button size="lg" variant="outline" className="text-lg px-8 py-6">
          Comparer les packs
        </Button>
      </DrawerTrigger>
      <DrawerContent className="max-h-[90vh]">
        <DrawerHeader className="text-left">
          <DrawerTitle className="text-2xl font-serif">
            Comparatif des packs
          </DrawerTitle>
          <DrawerDescription>
            Trouvez la formule qui correspond à vos besoins
          </DrawerDescription>
        </DrawerHeader>
        <div className="px-4 overflow-y-auto max-h-[60vh]">
          <PackComparatorContent />
        </div>
        <DrawerFooter className="pt-4">
          <DrawerClose asChild>
            <Button variant="outline">Fermer</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
