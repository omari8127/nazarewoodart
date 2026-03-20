import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/products";

const WhatsAppButton = () => (
  <a
    href={WHATSAPP_URL}
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[hsl(142,70%,41%)] text-white px-5 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
    aria-label="Contactar por WhatsApp"
  >
    <MessageCircle size={22} fill="white" />
    <span className="hidden sm:inline text-sm font-medium">WhatsApp</span>
  </a>
);

export default WhatsAppButton;
