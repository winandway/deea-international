import { Phone, Mail } from "lucide-react";
import { CONTACT } from "@/lib/contact";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 60% at 50% 50%, oklch(0.88 0.075 85 / 0.4), transparent 70%)",
        }}
      />

      <div className="mx-auto max-w-4xl px-6 text-center">
        <span className="text-xs font-medium tracking-[0.2em] text-gold-deep uppercase">
          Hablemos
        </span>
        <h2 className="mt-5 font-serif text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-foreground md:text-5xl lg:text-6xl">
          ¿Lista para tu próxima pieza favorita?
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
          Escríbenos o llámanos — te respondemos el mismo día con una cotización
          clara y sin compromisos.
        </p>

        <div className="mx-auto mt-12 grid max-w-2xl gap-4 sm:grid-cols-2">
          <a
            href={CONTACT.phone.tel}
            className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-6 text-left transition-all hover:-translate-y-0.5 hover:border-gold hover:shadow-lg hover:shadow-gold/15"
          >
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold-soft to-gold text-background shadow-sm">
              <Phone className="size-5" strokeWidth={2} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Llámanos
              </span>
              <span className="mt-0.5 block truncate font-serif text-lg font-semibold text-foreground">
                {CONTACT.phone.display}
              </span>
            </span>
          </a>

          <a
            href={CONTACT.email.mailto}
            className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-6 text-left transition-all hover:-translate-y-0.5 hover:border-gold hover:shadow-lg hover:shadow-gold/15"
          >
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold-soft to-gold text-background shadow-sm">
              <Mail className="size-5" strokeWidth={2} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Escríbenos
              </span>
              <span className="mt-0.5 block truncate font-serif text-base font-semibold text-foreground sm:text-lg">
                {CONTACT.email.display}
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
