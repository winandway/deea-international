import { PhoneRevealCard } from "@/components/shared/RevealPhone";
import { EmailRevealCard } from "@/components/shared/RevealEmail";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 65% at 50% 50%, oklch(0.58 0.23 25 / 0.2), transparent 70%)",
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
          <PhoneRevealCard />
          <EmailRevealCard />
        </div>
      </div>
    </section>
  );
}
