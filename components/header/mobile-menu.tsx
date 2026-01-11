"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";

const navLinks = [
  { href: "#travailler-avec-nous", label: "Services" },
  { href: "#packs", label: "Tarifs" },
  { href: "#exemples", label: "Réalisations" },
  { href: "#contact", label: "Contact" },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <Button
        onClick={() => setOpen(!open)}
        className="bg-transparent text-foreground hover:bg-muted"
        aria-label="Toggle menu"
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </Button>

      {open && (
        <div className="absolute bg-background/85 backdrop-blur-sm top-16 left-0 right-0 border-b border-border animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block px-3 py-2 text-sm text-foreground hover:text-primary transition-colors hover:bg-accent/50 rounded-md"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
