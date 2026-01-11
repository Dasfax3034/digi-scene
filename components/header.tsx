import Link from "next/link";
import ScrollEffectWrapper from "@/components/header/scroll-effect-wrapper";
import MobileMenu from "@/components/header/mobile-menu";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

const navLinks = [
  { href: "#travailler-avec-nous", label: "Services" },
  { href: "#packs", label: "Tarifs" },
  { href: "#exemples", label: "Réalisations" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <ScrollEffectWrapper>
      <nav className="flex justify-between items-center h-full px-4 md:px-6 lg:px-16 xl:px-20">
        {/* Logo */}
        <Link
          href="/"
          className={cn("text-3xl font-bold text-primary", "font-serif")}
          aria-label="DigiScene"
          title="DigiScene"
        >
          DigiScene
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Button key={link.href} variant="link" className="text-foreground">
              <Link href={link.href}>{link.label}</Link>
            </Button>
          ))}
        </div>

        {/* Mobile Menu */}
        <MobileMenu />
      </nav>
    </ScrollEffectWrapper>
  );
}