"use client";

import { useState, type ReactNode } from "react";
import { Mail, ArrowRight } from "lucide-react";
import { CONTACT, decodeEmail } from "@/lib/contact";

function useEmailReveal() {
  const [raw, setRaw] = useState<string | null>(null);
  return {
    revealed: !!raw,
    display: raw,
    mailto: raw
      ? `mailto:${raw}?subject=${encodeURIComponent(CONTACT.email.subject)}`
      : null,
    reveal: () => setRaw((r) => r ?? decodeEmail()),
  };
}

const cardClass =
  "group flex w-full items-center gap-4 rounded-2xl border border-border bg-card p-6 text-left transition-all hover:-translate-y-0.5 hover:border-gold hover:shadow-lg hover:shadow-gold/15";

export function EmailRevealCard() {
  const { revealed, display, mailto, reveal } = useEmailReveal();
  const inner = (
    <>
      <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-crimson-soft to-crimson-deep text-cream shadow-sm">
        <Mail className="size-5" strokeWidth={2} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-medium tracking-wide text-muted-foreground uppercase">
          Escríbenos
        </span>
        <span className="mt-0.5 block truncate font-serif text-base font-semibold text-foreground sm:text-lg">
          {revealed ? display : "Mostrar email"}
        </span>
      </span>
    </>
  );
  return revealed ? (
    <a href={mailto!} className={cardClass}>
      {inner}
    </a>
  ) : (
    <button type="button" onClick={reveal} className={cardClass}>
      {inner}
    </button>
  );
}

export function EmailRevealFooterLink() {
  const { revealed, display, mailto, reveal } = useEmailReveal();
  const cls =
    "group flex items-start gap-3 break-all text-left text-muted-foreground transition-colors hover:text-foreground";
  const inner = (
    <>
      <Mail
        className="mt-0.5 size-4 shrink-0 text-gold-deep"
        strokeWidth={1.8}
      />
      <span>{revealed ? display : "Mostrar email"}</span>
    </>
  );
  return revealed ? (
    <a href={mailto!} className={cls}>
      {inner}
    </a>
  ) : (
    <button type="button" onClick={reveal} className={cls}>
      {inner}
    </button>
  );
}

export function EmailRevealListItem() {
  const { revealed, display, mailto, reveal } = useEmailReveal();
  const inner = (
    <div className="flex items-start gap-5">
      <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-crimson-soft to-crimson-deep text-cream shadow-md shadow-gold/20">
        <Mail className="size-6" strokeWidth={1.8} />
      </span>
      <div className="min-w-0 flex-1 pt-1">
        <div className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
          Email
        </div>
        <div className="mt-1 font-serif text-lg font-semibold break-words text-foreground">
          {revealed ? display : "Mostrar email"}
        </div>
      </div>
    </div>
  );
  return revealed ? (
    <a href={mailto!} className="block">
      {inner}
    </a>
  ) : (
    <button type="button" onClick={reveal} className="block w-full text-left">
      {inner}
    </button>
  );
}

type MailButtonProps = {
  children: ReactNode;
  className?: string;
};

function openMail() {
  const email = decodeEmail();
  window.location.href = `mailto:${email}?subject=${encodeURIComponent(
    CONTACT.email.subject
  )}`;
}

export function HeroMailButton({ children, className }: MailButtonProps) {
  return (
    <button type="button" onClick={openMail} className={className}>
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
    </button>
  );
}

export function NavMailButton({ children, className }: MailButtonProps) {
  return (
    <button type="button" onClick={openMail} className={className}>
      {children}
    </button>
  );
}
