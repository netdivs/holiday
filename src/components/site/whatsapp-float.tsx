import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site";

export function WhatsAppFloat() {
  const link = whatsappLink("Hello Qamar, I would like to enquire about a stay.");
  if (!link) return null;

  return (
    <a
      href={link}
      target="_blank"
      rel="noreferrer"
      aria-label="Enquire on WhatsApp"
      className="fixed right-5 bottom-5 z-30 inline-flex size-12 items-center justify-center rounded-full bg-[#1f7a5a] text-white shadow-lg shadow-navy/20 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
    >
      <MessageCircle className="size-5" />
    </a>
  );
}
