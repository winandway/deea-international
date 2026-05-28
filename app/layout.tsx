import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import { CONTACT } from "@/lib/contact";
import "./globals.css";

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(CONTACT.brand.url),
  title: {
    default: "Deea International — Personal Shopper desde EE.UU.",
    template: "%s · Deea International",
  },
  description:
    "Personal shopper en Estados Unidos. Compramos, verificamos y enviamos con cuidado las piezas que amas — moda, tecnología y productos exclusivos — a tu puerta.",
  keywords: [
    "personal shopper",
    "compras Estados Unidos",
    "envío internacional",
    "Deea International",
    "Michigan",
  ],
  openGraph: {
    title: "Deea International — Personal Shopper desde EE.UU.",
    description:
      "Compramos, verificamos y enviamos con cuidado lo que buscas desde Estados Unidos.",
    url: CONTACT.brand.url,
    siteName: CONTACT.brand.name,
    locale: "es_ES",
    type: "website",
  },
};

// Nota: omitimos el campo `email` a propósito en el JSON-LD para evitar que
// scrapers de spam lo extraigan del HTML. El correo solo se revela al
// usuario tras una interacción explícita (ver components/shared/RevealEmail).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: CONTACT.brand.legalName,
  address: {
    "@type": "PostalAddress",
    addressLocality: CONTACT.address.locality,
    addressRegion: CONTACT.address.region,
    addressCountry: CONTACT.address.country,
  },
  url: CONTACT.brand.url,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${sans.variable} ${serif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
