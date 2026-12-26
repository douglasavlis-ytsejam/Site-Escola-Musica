import {MessageCircle} from 'lucide-react';
import {SCHOOL_CONFIG} from '../data/schoolConfig';

export function FloatingWhatsApp() {
  const cleanDigits = SCHOOL_CONFIG.whatsappNumber.replace(/\D/g, '');
  const hasWhatsapp = cleanDigits.length >= 10;

  const href = hasWhatsapp
    ? `https://wa.me/${cleanDigits}?text=${encodeURIComponent(
        'Olá! Visitei o site da Escola de Música YTSEJAM e gostaria de mais informações.'
      )}`
    : '#contato';

  return (
    <a
      href={href}
      target={hasWhatsapp ? '_blank' : undefined}
      rel={hasWhatsapp ? 'noopener noreferrer' : undefined}
      title={
        hasWhatsapp ? `WhatsApp: ${SCHOOL_CONFIG.whatsappDisplay}` : 'Entrar em contato'
      }
      aria-label={
        hasWhatsapp
          ? `Conversar com a Escola de Música YTSEJAM pelo WhatsApp ${SCHOOL_CONFIG.whatsappDisplay}`
          : 'Ir para o formulário de contato e WhatsApp da YTSEJAM'
      }
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg border border-emerald-400/30 transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-xs font-bold uppercase tracking-wider whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
