import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { ContactForm } from "@/components/sections/ContactForm";
import { PhoneRevealListItem } from "@/components/shared/RevealPhone";
import { EmailRevealListItem } from "@/components/shared/RevealEmail";
import { CONTACT } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Escríbenos o déjanos tu consulta. Te respondemos el mismo día con una cotización clara.",
};

const items = [
  {
    icon: MapPin,
    label: "Dirección",
    value: CONTACT.address.full,
    href: null,
  },
] as const;

export default function ContactoPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="relative overflow-hidden pt-20 pb-16 md:pt-28 md:pb-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 opacity-60"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 60% 50% at 50% 0%, oklch(0.46 0.21 22 / 0.3), transparent 70%)",
            }}
          />
          <div className="mx-auto max-w-4xl px-6 text-center">
            <span className="text-xs font-medium tracking-[0.2em] text-gold-deep uppercase">
              Hablemos
            </span>
            <h1 className="mt-4 font-serif text-4xl leading-[1.05] font-semibold tracking-tight text-balance md:text-5xl lg:text-6xl">
              Estamos aquí para ti.
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Cuéntanos qué buscas y te respondemos el mismo día con una
              cotización detallada y sin compromisos.
            </p>
          </div>
        </section>

        <section className="pb-24 md:pb-32">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[1.1fr_1fr] md:gap-16">
            <div className="order-2 md:order-1">
              <h2 className="font-serif text-2xl font-semibold md:text-3xl">
                Escríbenos un mensaje
              </h2>
              <p className="mt-2 text-muted-foreground">
                Completa el formulario y abriremos tu cliente de correo con todo
                pre-rellenado.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>

            <aside className="order-1 md:order-2">
              <h2 className="font-serif text-2xl font-semibold md:text-3xl">
                Formas de contacto
              </h2>
              <ul className="mt-8 space-y-5">
                <li className="rounded-2xl border border-border bg-card p-5 transition-all hover:border-gold/60 hover:shadow-md hover:shadow-gold/10">
                  <PhoneRevealListItem />
                </li>
                <li className="rounded-2xl border border-border bg-card p-5 transition-all hover:border-gold/60 hover:shadow-md hover:shadow-gold/10">
                  <EmailRevealListItem />
                </li>
                {items.map(({ icon: Icon, label, value, href }) => {
                  const content = (
                    <div className="flex items-start gap-5">
                      <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-crimson-soft to-crimson-deep text-cream shadow-md shadow-gold/20">
                        <Icon className="size-6" strokeWidth={1.8} />
                      </span>
                      <div className="min-w-0 flex-1 pt-1">
                        <div className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
                          {label}
                        </div>
                        <div className="mt-1 font-serif text-lg font-semibold break-words text-foreground">
                          {value}
                        </div>
                      </div>
                    </div>
                  );

                  return (
                    <li
                      key={label}
                      className="rounded-2xl border border-border bg-card p-5 transition-all hover:border-gold/60 hover:shadow-md hover:shadow-gold/10"
                    >
                      {href ? (
                        <a href={href} className="block">
                          {content}
                        </a>
                      ) : (
                        content
                      )}
                    </li>
                  );
                })}
              </ul>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
