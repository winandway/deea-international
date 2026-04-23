"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { CONTACT } from "@/lib/contact";

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const body = [
      `Nombre: ${name}`,
      `Email: ${email}`,
      phone && `Teléfono: ${phone}`,
      "",
      "Mensaje:",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    const href = `mailto:${CONTACT.email.display}?subject=${encodeURIComponent(
      `Consulta de ${name || "un cliente"} — Deea International`
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = href;
    setTimeout(() => setSubmitting(false), 800);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="name" label="Nombre" type="text" required autoComplete="name" />
        <Field name="email" label="Email" type="email" required autoComplete="email" />
      </div>
      <Field name="phone" label="Teléfono (opcional)" type="tel" autoComplete="tel" />
      <div>
        <label
          htmlFor="message"
          className="mb-2 block text-xs font-medium tracking-[0.15em] text-muted-foreground uppercase"
        >
          Mensaje
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Cuéntanos qué producto buscas o en qué podemos ayudarte…"
          className="block w-full resize-none rounded-xl border border-border bg-card px-4 py-3 text-foreground placeholder:text-muted-foreground/70 focus:border-gold focus:ring-2 focus:ring-gold/30 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-7 text-base font-medium text-background shadow-md transition-all hover:bg-foreground/90 hover:shadow-lg disabled:opacity-60"
      >
        {submitting ? "Abriendo…" : "Enviar mensaje"}
        <Send className="size-4" strokeWidth={2} />
      </button>
    </form>
  );
}

function Field({
  name,
  label,
  type,
  required,
  autoComplete,
}: {
  name: string;
  label: string;
  type: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-xs font-medium tracking-[0.15em] text-muted-foreground uppercase"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="block h-12 w-full rounded-xl border border-border bg-card px-4 text-foreground placeholder:text-muted-foreground/70 focus:border-gold focus:ring-2 focus:ring-gold/30 focus:outline-none"
      />
    </div>
  );
}
