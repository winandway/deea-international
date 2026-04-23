import { MessageCircle } from "lucide-react";
import { CONTACT } from "@/lib/contact";

export function WhatsAppButton() {
  return (
    <a
      href={CONTACT.whatsapp.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chatear por WhatsApp con Deea International"
      className="animate-whatsapp-pulse group fixed right-6 bottom-6 z-50 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white transition-transform duration-200 hover:scale-105 hover:bg-[#1ebe5d] focus-visible:ring-4 focus-visible:ring-[#25D366]/40 focus-visible:outline-none"
    >
      <MessageCircle className="size-6" strokeWidth={2.2} />
      <span className="sr-only">WhatsApp</span>
    </a>
  );
}
