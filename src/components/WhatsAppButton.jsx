import { FaWhatsapp } from "react-icons/fa";

// Remplace par le vrai numéro WhatsApp de NSK Group (format international, sans "+" ni espaces)
const PHONE_NUMBER = "224XXXXXXXXX";
const DEFAULT_MESSAGE = "Bonjour NSK Group, je souhaite avoir plus d'informations.";

function WhatsAppButton() {
  const link = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(
    DEFAULT_MESSAGE
  )}`;

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Discuter sur WhatsApp"
      className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-50 bg-[#25D366] text-white p-3 sm:p-4 rounded-full shadow-lg hover:bg-[#1ebe5b] transition-all duration-300 flex items-center justify-center"
    >
      {/* Halo pulsant pour attirer l'oeil sans être intrusif */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-75 animate-ping" />
      <FaWhatsapp size={26} className="relative" />
    </a>
  );
}

export default WhatsAppButton;
