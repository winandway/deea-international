import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  Linkedin,
  Sparkles,
} from "lucide-react";
import { CONTACT } from "@/lib/contact";

const socials = [
  { icon: Instagram, label: "Instagram", href: CONTACT.social.instagram.href },
  { icon: Facebook, label: "Facebook", href: CONTACT.social.facebook.href },
  { icon: Linkedin, label: "LinkedIn", href: CONTACT.social.linkedin.href },
];

const exploreLinks = [
  { href: "/#servicios", label: "Servicios" },
  { href: "/#como-funciona", label: "Cómo funciona" },
  { href: "/contacto", label: "Contacto" },
];

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-secondary/30">
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-10">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5"
              aria-label="Deea International"
            >
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-gold-soft to-gold-deep text-background shadow-sm">
                <Sparkles className="size-4.5" strokeWidth={2.2} />
              </span>
              <span className="font-serif text-xl font-semibold tracking-tight">
                Deea <span className="text-gold-deep">International</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm leading-relaxed text-muted-foreground">
              Tu personal shopper en Estados Unidos. Compramos, verificamos y
              enviamos con cuidado las piezas que amas.
            </p>

            <ul className="mt-6 flex items-center gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-all hover:border-gold hover:bg-gold/10 hover:text-gold-deep"
                  >
                    <Icon className="size-4" strokeWidth={1.8} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium tracking-[0.2em] text-foreground uppercase">
              Explorar
            </h3>
            <ul className="mt-5 space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium tracking-[0.2em] text-foreground uppercase">
              Contacto
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a
                  href={CONTACT.phone.tel}
                  className="group flex items-start gap-3 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Phone
                    className="mt-0.5 size-4 shrink-0 text-gold-deep"
                    strokeWidth={1.8}
                  />
                  <span>{CONTACT.phone.display}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.email.mailto}
                  className="group flex items-start gap-3 break-all text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Mail
                    className="mt-0.5 size-4 shrink-0 text-gold-deep"
                    strokeWidth={1.8}
                  />
                  <span>{CONTACT.email.display}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-gold-deep"
                  strokeWidth={1.8}
                />
                <span>{CONTACT.address.footer}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-border/60 pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {CONTACT.brand.legalName}. Todos los
            derechos reservados.
          </p>
          <p className="font-serif tracking-wide">
            Hecho con cuidado desde Michigan.
          </p>
        </div>
      </div>
    </footer>
  );
}
