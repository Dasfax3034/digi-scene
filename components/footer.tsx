import Link from "next/link";
import { Mail, MapPin, Clock } from "lucide-react";
import { OrganicBlob2, OrganicBlob4 } from "./organic-shapes";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-background/95 backdrop-blur-sm border-t border-border py-20 overflow-hidden">
      {/* Decorative organic shapes - plus subtiles */}
      <OrganicBlob2 className="absolute top-0 right-0 w-[500px] h-[500px] text-primary/3 -translate-y-1/3 translate-x-1/4 opacity-50" />
      <OrganicBlob4 className="absolute bottom-0 left-0 w-[600px] h-[600px] text-accent/3 translate-y-1/3 -translate-x-1/4 opacity-50" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* About Column */}
          <div className="space-y-6">
            <Link
              href="/"
              className="inline-block text-3xl font-bold font-serif text-primary hover:opacity-80 transition-opacity"
            >
              DigiScene
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Création de sites web élégants et performants pour les compagnies de théâtre et artistes du spectacle vivant.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-base font-semibold text-foreground mb-6">
              Navigation
            </h3>
            <ul className="space-y-3">
              {[
                { href: "/#accueil", label: "Accueil" },
                { href: "/#pourquoi", label: "Pourquoi" },
                { href: "/#packs", label: "Nos Packs" },
                { href: "/#exemples", label: "Exemples" },
                { href: "/#contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h3 className="text-base font-semibold text-foreground mb-6">
              Informations légales
            </h3>
            <ul className="space-y-3">
              {[
                { href: "/mentions-legales", label: "Mentions légales" },
                { href: "/cgv", label: "CGV" },
                { href: "/politique-confidentialite", label: "Politique de confidentialité" },
                { href: "/cookies", label: "Gestion des cookies" },
                { href: "/foire-aux-questions", label: "FAQ" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-base font-semibold text-foreground mb-6">
              Nous contacter
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <Mail className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <Link
                  href="mailto:contact@digi-scene.fr"
                  className="hover:text-primary transition-colors break-all"
                >
                  contact@digi-scene.fr
                </Link>
              </li>
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>Paris, France</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>Lun-Ven : 9h-18h</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/50 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © {currentYear} DigiScene. Tous droits réservés.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

