import Image from "next/image";
import { Sparkles, ShieldCheck, Plane } from "lucide-react";
import { HeroMailButton } from "@/components/shared/RevealEmail";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 65% 55% at 50% 0%, oklch(0.46 0.21 22 / 0.35), transparent 70%), radial-gradient(ellipse 45% 65% at 95% 100%, oklch(0.58 0.23 25 / 0.22), transparent 70%)",
        }}
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-16 pb-24 md:grid-cols-[1.05fr_0.95fr] md:gap-16 md:pt-24 md:pb-32 lg:gap-20">
        <div className="text-center md:text-left">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-crimson/40 bg-ink-elevated/60 px-4 py-1.5 text-xs font-medium tracking-wide text-crimson-soft uppercase backdrop-blur-sm">
            <Sparkles className="size-3.5" strokeWidth={2.2} />
            Personal Shopper · EE.UU. → Latinoamérica
          </span>

          <h1 className="font-serif text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-foreground sm:text-5xl md:text-[3.5rem] lg:text-6xl">
            Lo que buscas en Estados Unidos,{" "}
            <span className="text-crimson italic">entregado con elegancia</span>{" "}
            a tu puerta.
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground text-pretty md:text-xl">
            Compramos, verificamos y enviamos con cuidado las piezas que amas —
            moda, tecnología y productos exclusivos — con el servicio atento
            que mereces.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <HeroMailButton className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-7 text-base font-medium text-background shadow-lg shadow-crimson/20 transition-all hover:bg-foreground/90 hover:shadow-xl hover:shadow-crimson/30">
              Solicita tu compra
            </HeroMailButton>
            <a
              href="#servicios"
              className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-background/40 px-7 text-base font-medium text-foreground backdrop-blur-sm transition-all hover:border-crimson/60 hover:bg-ink-elevated"
            >
              Ver servicios
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-muted-foreground md:justify-start">
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-crimson" />
              Compra verificada
            </span>
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-crimson" />
              Envío seguro
            </span>
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-crimson" />
              Atención personal
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md md:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border/70 shadow-2xl shadow-black/50">
            <Image
              src="/images/hero.jpg"
              alt="Personal shopper seleccionando piezas para envío internacional"
              fill
              sizes="(min-width: 768px) 46vw, 100vw"
              className="object-cover"
              priority
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent"
            />
            <div
              aria-hidden
              className="absolute inset-0 ring-1 ring-inset ring-white/10"
            />
          </div>

          <div className="absolute -bottom-6 -left-4 hidden rotate-[-4deg] rounded-2xl border border-border bg-card px-5 py-4 shadow-xl shadow-black/40 backdrop-blur-md sm:flex sm:items-center sm:gap-3 md:-left-6">
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-crimson/15 text-crimson-soft">
              <ShieldCheck className="size-5" strokeWidth={1.8} />
            </span>
            <div className="text-left leading-tight">
              <div className="text-[10px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
                Verificado
              </div>
              <div className="font-serif text-sm font-semibold">
                Fotos antes de enviar
              </div>
            </div>
          </div>

          <div className="absolute -top-5 -right-3 hidden rotate-[5deg] rounded-2xl border border-border bg-card px-5 py-4 shadow-xl shadow-black/40 backdrop-blur-md sm:flex sm:items-center sm:gap-3 md:-right-6">
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-crimson/15 text-crimson-soft">
              <Plane className="size-5" strokeWidth={1.8} />
            </span>
            <div className="text-left leading-tight">
              <div className="text-[10px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
                Envío
              </div>
              <div className="font-serif text-sm font-semibold">
                Internacional
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
