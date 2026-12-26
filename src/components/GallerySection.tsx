import {useState, useEffect} from 'react';
import {Maximize2, X, ChevronLeft, ChevronRight, Instagram, ArrowUpRight} from 'lucide-react';
import {GALLERY_ITEMS, SCHOOL_CONFIG} from '../data/schoolConfig';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section id="galeria" className="py-20 sm:py-24 bg-[#0D0D10] border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-red-500 mb-3">
              Galeria YTSEJAM
            </p>
            <h2
              className="font-display font-bold uppercase tracking-tight text-white leading-[1.02]"
              style={{fontSize: 'clamp(2rem, 3.8vw, 3.2rem)', textWrap: 'balance'}}
            >
              A música acontece aqui.
            </h2>
          </div>

          <a
            href={SCHOOL_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#16161C] border border-zinc-700 hover:border-zinc-500 text-xs font-semibold text-zinc-200 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <Instagram className="w-4 h-4 text-red-500" aria-hidden="true" />
            <span>Seguir {SCHOOL_CONFIG.instagramHandle}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
          </a>
        </div>

        {/* Asymmetric Mosaic Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[210px] gap-4">
          {GALLERY_ITEMS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`group relative rounded-xl overflow-hidden border border-zinc-800 bg-[#141419] text-left focus-visible:outline-2 focus-visible:outline-red-500 ${item.aspectClass}`}
              aria-label={`Ampliar ${item.title}`}
            >
              {!failedImages[item.id] ? (
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({...prev, [item.id]: true}))
                  }
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-4 text-zinc-400 text-sm">
                  {item.title}
                </div>
              )}

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-black/25 to-transparent"
              />

              <span className="absolute top-3 right-3 w-8 h-8 rounded-md bg-black/70 border border-zinc-700 text-zinc-200 inline-flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              </span>

              <div className="absolute bottom-0 inset-x-0 p-4">
                <p className="text-[11px] text-zinc-300 flex items-center gap-2 mb-0.5">
                  <span className="text-red-400 font-semibold">{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.mediaKind}</span>
                </p>
                <h3 className="font-display text-xl font-bold uppercase text-white tracking-wide">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>

        <p className="mt-5 text-xs text-zinc-500">
          Galeria estruturada para recebimento contínuo de fotos reais, vídeos de ensaios e
          integração com o perfil oficial da escola no Instagram.
        </p>
      </div>

      {/* Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
          onClick={() => setActiveIndex(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-lightbox-title"
            className="relative w-full max-w-4xl rounded-xl bg-[#111115] border border-zinc-700 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[55vh] max-h-[540px] bg-black">
              <img
                src={activeItem.imageUrl}
                alt={activeItem.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />

              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Fechar imagem ampliada"
                className="absolute top-4 right-4 w-11 h-11 rounded-md bg-black/80 border border-zinc-700 text-white inline-flex items-center justify-center hover:bg-zinc-900"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
                }
                aria-label="Imagem anterior"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-md bg-black/75 border border-zinc-700 text-white inline-flex items-center justify-center hover:bg-zinc-900"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length)}
                aria-label="Próxima imagem"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-md bg-black/75 border border-zinc-700 text-white inline-flex items-center justify-center hover:bg-zinc-900"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-zinc-800">
              <div>
                <p className="text-xs text-zinc-400 mb-1 flex items-center gap-2">
                  <span className="text-red-400 font-semibold">{activeItem.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>Registro ilustrativo aguardando acervo oficial</span>
                </p>
                <h3
                  id="gallery-lightbox-title"
                  className="font-display text-2xl font-bold uppercase text-white"
                >
                  {activeItem.title}
                </h3>
                <p className="text-sm text-zinc-300 mt-1">{activeItem.caption}</p>
              </div>
              <span className="text-xs font-mono text-zinc-400 tabular-nums shrink-0">
                {activeIndex + 1} / {GALLERY_ITEMS.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
