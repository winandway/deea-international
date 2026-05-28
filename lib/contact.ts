// Email almacenado como códigos de carácter para que los scrapers de spam
// (que buscan patrones tipo /[\w.-]+@[\w.-]+\.\w+/ en el HTML/JS) no lo
// extraigan en texto plano. Se ensambla solo en el cliente al interactuar.
// Cadena: ok@deeainternational.com
const EMAIL_CODES = [
  0x6f, 0x6b, 0x40, 0x64, 0x65, 0x65, 0x61, 0x69, 0x6e, 0x74, 0x65, 0x72, 0x6e,
  0x61, 0x74, 0x69, 0x6f, 0x6e, 0x61, 0x6c, 0x2e, 0x63, 0x6f, 0x6d,
] as const;

export const CONTACT = {
  email: {
    subject: "Consulta sobre Personal Shopper - Deea International",
    codes: EMAIL_CODES,
  },
  address: {
    footer: "Novi, Michigan · USA",
    full: "Novi, Michigan, Estados Unidos",
    locality: "Novi",
    region: "MI",
    country: "US",
  },
  social: {
    instagram: {
      handle: "@deeainternational",
      href: "#",
    },
    facebook: {
      handle: "/deeainternational",
      href: "#",
    },
    linkedin: {
      handle: "/company/deea-international",
      href: "#",
    },
  },
  brand: {
    legalName: "Deea International LLC",
    name: "Deea International",
    url: "https://deeainternational.com",
  },
} as const;

export function decodeEmail(): string {
  return String.fromCharCode(...CONTACT.email.codes);
}

export function buildMailto(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  params.set("subject", subject ?? CONTACT.email.subject);
  if (body) params.set("body", body);
  return `mailto:${decodeEmail()}?${params.toString()}`;
}
