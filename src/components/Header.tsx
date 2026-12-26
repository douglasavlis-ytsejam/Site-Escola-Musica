import {useState, useEffect} from 'react';
import {Menu, X, ArrowUpRight} from 'lucide-react';
import {BrandMark} from './BrandMark';
import {SCHOOL_CONFIG} from '../data/schoolConfig';

const NAV_LINKS = [
  {label: 'Início', href: '#inicio'},
  {label: 'A Escola', href: '#escola'},
  {label: 'Cursos', href: '#cursos'},
  {label: 'Estrutura', href: '#estrutura'},
  {label: 'Prática de Bandas', href: '#bandas'},
  {label: 'Recitais', href: '#recitais'},
  {label: 'Contato', href: '#contato'},
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const hasWhatsapp = Boolean(SCHOOL_CONFIG.whatsappNumber.trim());
  const ctaHref = hasWhatsapp
    ? `https://wa.me/${SCHOOL_CONFIG.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
        'Olá! Gostaria de conhecer a Escola de Música YTSEJAM e agendar uma visita.'
      )}`
    : '#contato';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#09090B]/95 backdrop-blur-md border-b border-zinc-800/80'
          : 'bg-gradient-to-b from-[#09090B]/90 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-6">
        {/* Zone 1: Brand mark */}
        <a
          href="#inicio"
          aria-label="Escola de Música YTSEJAM – Voltar ao início"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500 rounded-sm"
        >
          <BrandMark />
        </a>

        {/* Zone 2: Primary navigation */}
        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-5 xl:gap-6">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-red-600 after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action + Mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={ctaHref}
            target={hasWhatsapp ? '_blank' : undefined}
            rel={hasWhatsapp ? 'noopener noreferrer' : undefined}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold tracking-wider uppercase rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Quero conhecer a escola</span>
            {hasWhatsapp && <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-zinc-800 bg-zinc-900/90 text-zinc-100 hover:bg-zinc-800 transition-colors focus-visible:outline-2 focus-visible:outline-red-500"
            aria-label="Abrir menu de navegação"
            aria-expanded={mobileMenuOpen}
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile slide-over drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação móvel"
            className="relative w-full max-w-xs bg-[#0D0D10] border-l border-zinc-800 h-full flex flex-col justify-between p-6 overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-zinc-800">
                <BrandMark size="drawer" />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-11 h-11 inline-flex items-center justify-center rounded-md border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800"
                  aria-label="Fechar menu"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Menu mobile" className="mt-6 flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3 px-3 rounded-md text-base font-medium text-zinc-200 hover:text-white hover:bg-zinc-800/70 transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-zinc-800 space-y-4">
              <a
                href={ctaHref}
                target={hasWhatsapp ? '_blank' : undefined}
                rel={hasWhatsapp ? 'noopener noreferrer' : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold tracking-wider uppercase rounded-md transition-colors"
              >
                <span>Quero conhecer a escola</span>
              </a>
              <div className="space-y-1 text-xs text-zinc-400 leading-relaxed">
                <p className="text-zinc-200 font-medium tabular-nums">
                  WhatsApp: {SCHOOL_CONFIG.whatsappDisplay}
                </p>
                <p>
                  {SCHOOL_CONFIG.addressLine} · {SCHOOL_CONFIG.neighborhood} · Curitiba/PR
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
