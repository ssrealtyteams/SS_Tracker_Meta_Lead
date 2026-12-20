import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '../config';

export default function WhatsAppButton() {
  return (
    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with us for help"
      className="fixed bottom-20 right-4 z-40 flex items-center gap-2 rounded-full bg-[#25d366] px-4 py-3 text-sm font-extrabold text-[#06301a] shadow-xl transition hover:scale-105 md:bottom-6">
      <MessageCircle size={20} /> <span className="hidden sm:inline">Need help?</span>
    </a>
  );
}
