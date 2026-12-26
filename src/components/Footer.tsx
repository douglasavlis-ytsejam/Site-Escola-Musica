import {Instagram, MapPin, MessageCircle} from 'lucide-react';
import {COURSES, SCHOOL_CONFIG} from '../data/schoolConfig';
import {BrandMark} from './BrandMark';

const FOOTER_NAV = [
  {label: 'Início', href: '#inicio'},
  {label: 'A Escola', href: '#escola'},
  {label: 'Cursos', href: '#cursos'},
  {label: 'Metodologia', href: '#metodologia'},
  {label: 'Estrutura', href: '#estrutura'},
  {label: 'Prática de Bandas', href: '#bandas'},
  {label: 'Recitais', href: '#recitais'},
  {label: 'Galeria', href: '#galeria'},
  {label: 'Professores', href: '#professores'},
  {label: 'Contato', href: '#contato'},
  {label: 'Perguntas Frequentes', href: '#faq'},
];

export function Footer() {
  const cleanWhatsappDigits = SCHOOL_CONFIG.whatsappNumber.replace(/\D/g, '');
  const hasWhatsapp = cleanWhatsappDigits.length >= 10;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050507] border-t border-zinc-800/90 text-zinc-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-zinc-800/80">
          {/* Institutional presentation */}
          <div className="lg:col-span-4 space-y-4">
            <BrandMark size="footer" />
            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              A Escola de Música YTSEJAM transforma alunos em músicos preparados para tocar,
              interpretar, criar e compartilhar experiências reais no palco.
            </p>
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 pt-1">
              <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                {SCHOOL_CONFIG.addressLine} · {SCHOOL_CONFIG.neighborhood} · {SCHOOL_CONFIG.cityState}
              </span>
            </div>
          </div>

          {/* Navigation links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white mb-4">
              Navegação
            </h3>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-zinc-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses list */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white mb-4">
              Cursos
            </h3>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-3 text-xs sm:text-sm text-zinc-400">
              {COURSES.map((course) => (
                <li key={course.id}>
                  <a href="#cursos" className="hover:text-white transition-colors">
                    {course.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white">
              Canais
            </h3>
            <div className="space-y-3 text-sm">
              {hasWhatsapp ? (
                <a
                  href={`https://wa.me/${cleanWhatsappDigits}?text=${encodeURIComponent(
                    'Olá! Vim pelo site da Escola de Música YTSEJAM e gostaria de mais informações.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-zinc-300 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="leading-tight">
                    <span className="block font-medium text-white">WhatsApp</span>
                    <span className="text-xs text-zinc-400 tabular-nums whitespace-nowrap">
                      {SCHOOL_CONFIG.whatsappDisplay}
                    </span>
                  </span>
                </a>
              ) : (
                <a
                  href="#contato"
                  className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-red-500 shrink-0" aria-hidden="true" />
                  <span>WhatsApp (em breve)</span>
                </a>
              )}

              <a
                href={SCHOOL_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 text-zinc-300 hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4 text-red-500 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-tight">
                  <span className="block font-medium text-white">Instagram</span>
                  <span className="text-xs text-zinc-400 whitespace-nowrap">
                    {SCHOOL_CONFIG.instagramHandle}
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Closing Motto */}
        <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-zinc-500">
          <p className="font-semibold tracking-wider text-zinc-300 uppercase">
            Escola de Música YTSEJAM — Sua paixão pela música, nossa inspiração para ensinar.
          </p>
          <p>
            © {currentYear} {SCHOOL_CONFIG.name}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
