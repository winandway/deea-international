import { ArrowRight, Sparkles } from "lucide-react";
import { CONTACT } from "@/lib/contact";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 50% at 50% 0%, oklch(0.88 0.075 85 / 0.6), transparent 70%), radial-gradient(ellipse 40% 60% at 90% 100%, oklch(0.76 0.115 80 / 0.25), transparent 70%)",
        }}
      />

      <div className="mx-auto flex max-w-6xl flex-col items-center px-6 pt-20 pb-24 text-center md:pt-28 md:pb-32">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-background/60 px-4 py-1.5 text-xs font-medium tracking-wide text-gold-deep uppercase backdrop-blur-sm">
          <Sparkles className="size-3.5" strokeWidth={2.2} />
          Personal Shopper · EE.UU. → Latinoamérica
        </span>

        <h1 className="max-w-4xl font-serif text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          Lo que buscas en Estados Unidos,{" "}
          <span className="text-gold-deep italic">entregado con elegancia</span>{" "}
          a tu puerta.
        </h1>

        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty md:text-xl">
          Compramos, verificamos y enviamos con cuidado las piezas que amas —
          moda, tecnología, cosmética y productos exclusivos — con el servicio
          atento que mereces.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <a
            href={CONTACT.email.mailto}
            className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-7 text-base font-medium text-background shadow-lg shadow-foreground/10 transition-all hover:bg-foreground/90 hover:shadow-xl"
          >
            Solicita tu compra
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#servicios"
            className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-background/60 px-7 text-base font-medium text-foreground backdrop-blur-sm transition-all hover:border-gold/60 hover:bg-background"
          >
            Ver servicios
          </a>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-gold" />
            Compra verificada
          </span>
          <span className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-gold" />
            Envío seguro
          </span>
          <span className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-gold" />
            Atención personalizada
          </span>
        </div>
      </div>
    </section>
  );
}
