import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/outreach";
import { trackOutreachEvent } from "@/lib/outreach";

export default function WhatsAppButton() {
  return (
    <a
      className="outreach-whatsapp-float"
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with HopeHeart on WhatsApp"
      onClick={() => trackOutreachEvent("button_click", "whatsapp")}
    >
      <MessageCircle size={21} aria-hidden="true" />
      <span>Chat with us</span>
    </a>
  );
}
