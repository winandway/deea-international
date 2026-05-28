"use client";

import { useState } from "react";
import { Phone } from "lucide-react";

const CODES = [0x2b, 0x31, 0x36, 0x36, 0x39, 0x38, 0x38, 0x38, 0x35, 0x31, 0x34, 0x30];

const decode = () => String.fromCharCode(...CODES);

const formatDisplay = (raw: string) =>
  `${raw.slice(0, 2)} (${raw.slice(2, 5)}) ${raw.slice(5, 8)}-${raw.slice(8)}`;

function usePhoneReveal() {
  const [raw, setRaw] = useState<string | null>(null);
  return {
    revealed: !!raw,
    display: raw ? formatDisplay(raw) : null,
    tel: raw ? `tel:${raw}` : null,
    reveal: () => setRaw((r) => r ?? decode()),
  };
}

const cardClass =
  "group flex w-full items-center gap-4 rounded-2xl border border-border bg-card p-6 text-left transition-all hover:-translate-y-0.5 hover:border-gold hover:shadow-lg hover:shadow-gold/15";

export function PhoneRevealCard() {
  const { revealed, display, tel, reveal } = usePhoneReveal();
  const inner = (
    <>
      <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-crimson-soft to-crimson-deep text-cream shadow-sm">
        <Phone className="size-5" strokeWidth={2} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-medium tracking-wide text-muted-foreground uppercase">
          Llámanos
        </span>
        <span className="mt-0.5 block truncate font-serif text-lg font-semibold text-foreground">
          {revealed ? display : "Mostrar número"}
        </span>
      </span>
    </>
  );
  return revealed ? (
    <a href={tel!} className={cardClass}>
      {inner}
    </a>
  ) : (
    <button type="button" onClick={reveal} className={cardClass}>
      {inner}
    </button>
  );
}

export function PhoneRevealFooterLink() {
  const { revealed, display, tel, reveal } = usePhoneReveal();
  const cls =
    "group flex items-start gap-3 text-left text-muted-foreground transition-colors hover:text-foreground";
  const inner = (
    <>
      <Phone
        className="mt-0.5 size-4 shrink-0 text-gold-deep"
        strokeWidth={1.8}
      />
      <span>{revealed ? display : "Mostrar teléfono"}</span>
    </>
  );
  return revealed ? (
    <a href={tel!} className={cls}>
      {inner}
    </a>
  ) : (
    <button type="button" onClick={reveal} className={cls}>
      {inner}
    </button>
  );
}

export function PhoneRevealListItem() {
  const { revealed, display, tel, reveal } = usePhoneReveal();
  const inner = (
    <div className="flex items-start gap-5">
      <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-crimson-soft to-crimson-deep text-cream shadow-md shadow-gold/20">
        <Phone className="size-6" strokeWidth={1.8} />
      </span>
      <div className="min-w-0 flex-1 pt-1">
        <div className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
          Teléfono
        </div>
        <div className="mt-1 font-serif text-lg font-semibold break-words text-foreground">
          {revealed ? display : "Mostrar número"}
        </div>
      </div>
    </div>
  );
  return revealed ? (
    <a href={tel!} className="block">
      {inner}
    </a>
  ) : (
    <button type="button" onClick={reveal} className="block w-full text-left">
      {inner}
    </button>
  );
}
