import { MessageCircle } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';

export default function WhatsAppButton() {
  const defaultMessage = "Hello AVIKA! I'm interested in your CNC machines and design services.";
  const whatsappUrl = `${siteConfig.company.socialLinks.whatsapp}?text=${encodeURIComponent(defaultMessage)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#128C7E] text-white p-3.5 rounded-full shadow-lg shadow-[#25D366]/30 transition-all hover:scale-110 hover:-translate-y-1 group flex items-center justify-center"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={28} />
      
      {/* Tooltip */}
      <span className="absolute right-full mr-4 bg-surface-900 text-white text-xs font-medium px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-xl">
        Chat with us!
        <span className="absolute top-1/2 -right-1 -mt-1 w-2 h-2 bg-surface-900 transform rotate-45"></span>
      </span>
    </a>
  );
}
