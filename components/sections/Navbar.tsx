import Link from "next/link";
import { Sparkles } from "lucide-react";
import { CONTACT } from "@/lib/contact";

const navLinks = [
  { href: "/#servicios", label: "Servicios" },
  { href: "/#como-funciona", label: "Cómo funciona" },
  { href: "/contacto", label: "Contacto" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex h-18 max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="group flex items-center gap-2.5"
          aria-label="Deea International — inicio"
        >
          <span className="relative inline-flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-gold-soft to-gold-deep text-background shadow-sm">
            <Sparkles className="size-4.5" strokeWidth={2.2} />
          </span>
          <span className="font-serif text-xl font-semibold tracking-tight text-foreground">
            Deea <span className="text-gold-deep">International</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="relative text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <a
          href={CONTACT.email.mailto}
          className="inline-flex h-10 items-center justify-center rounded-full bg-foreground px-5 text-sm font-medium text-background transition-all hover:bg-foreground/90 hover:shadow-md"
        >
          Comenzar
        </a>
      </nav>
    </header>
  );
}
