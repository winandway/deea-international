export const CONTACT = {
  phone: {
    display: "+1 (669) 888-5140",
    tel: "tel:+16698885140",
    raw: "+16698885140",
  },
  email: {
    display: "yes@deeainternational.com",
    subject: "Consulta sobre Personal Shopper - Deea International",
    get mailto() {
      return `mailto:${this.display}?subject=${encodeURIComponent(this.subject)}`;
    },
  },
  whatsapp: {
    message:
      "Hola Deea International, me interesa su servicio de personal shopper",
    get url() {
      return `https://wa.me/16698885140?text=${encodeURIComponent(this.message)}`;
    },
    plainUrl: "https://wa.me/16698885140",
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
