import { ShoppingBag, ShieldCheck, Plane, Gem } from "lucide-react";

const services = [
  {
    icon: ShoppingBag,
    title: "Compra personalizada",
    description:
      "Buscamos y adquirimos por ti desde boutiques, outlets y tiendas online de EE.UU. — incluso ediciones limitadas y productos sold out.",
  },
  {
    icon: ShieldCheck,
    title: "Verificación y calidad",
    description:
      "Revisamos cada pieza antes de enviarla. Te mandamos fotos y video de lo que compraste para que aceptes con total confianza.",
  },
  {
    icon: Plane,
    title: "Envío internacional",
    description:
      "Consolidamos tus pedidos y gestionamos el envío seguro a tu país, con seguimiento en tiempo real hasta tu puerta.",
  },
  {
    icon: Gem,
    title: "Curaduría exclusiva",
    description:
      "¿No sabes qué quieres? Te asesoramos con selecciones curadas según tu estilo, ocasión y presupuesto.",
  },
];

const steps = [
  { n: "01", title: "Cuéntanos", text: "Envíanos el link, foto o descripción del producto." },
  { n: "02", title: "Cotizamos", text: "Recibes el costo total: producto, envío y servicio." },
  { n: "03", title: "Compramos", text: "Adquirimos el producto y te enviamos confirmación." },
  { n: "04", title: "Entregamos", text: "Te llega a tu puerta — verificado y bien empacado." },
];

export function Services() {
  return (
    <>
      <section id="servicios" className="scroll-mt-20 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-medium tracking-[0.2em] text-gold-deep uppercase">
              Nuestros servicios
            </span>
            <h2 className="mt-4 font-serif text-3xl leading-tight font-semibold tracking-tight text-balance text-foreground md:text-4xl lg:text-5xl">
              Un servicio completo, del clic a tu puerta.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Nos encargamos de cada detalle para que recibas lo que quieres,
              cuando lo quieres, sin complicaciones.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {services.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-lg hover:shadow-gold/10"
              >
                <div className="mb-5 inline-flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-gold-soft/40 to-gold/30 text-gold-deep">
                  <Icon className="size-5.5" strokeWidth={1.8} />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground">
                  {title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="como-funciona"
        className="scroll-mt-20 border-y border-border/60 bg-secondary/40 py-24 md:py-28"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-medium tracking-[0.2em] text-gold-deep uppercase">
              Cómo funciona
            </span>
            <h2 className="mt-4 font-serif text-3xl leading-tight font-semibold tracking-tight text-balance text-foreground md:text-4xl">
              Cuatro pasos simples.
            </h2>
          </div>

          <ol className="mt-12 grid gap-6 md:grid-cols-4">
            {steps.map((step) => (
              <li key={step.n} className="relative">
                <div className="font-serif text-4xl font-light text-gold-deep md:text-5xl">
                  {step.n}
                </div>
                <h3 className="mt-3 font-serif text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
