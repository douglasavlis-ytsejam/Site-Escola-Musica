import {useState} from 'react';
import {ArrowRight, Calendar, MapPin} from 'lucide-react';
import {MEDIA_ASSETS, SCHOOL_CONFIG} from '../data/schoolConfig';

export function HeroSection({
  onScheduleTrial,
}: {
  onScheduleTrial: () => void;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="inicio"
      className="relative min-h-[88vh] flex flex-col justify-end pt-28 pb-12 sm:pb-16 overflow-hidden bg-[#09090B]"
    >
      {/* Background stage photography with protective fallback */}
      <div className="absolute inset-0 z-0">
        {!imageFailed ? (
          <img
            src={MEDIA_ASSETS.heroStage}
            alt="Banda se apresentando ao vivo em palco com iluminação profissional"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#19090B] via-[#0E0E12] to-[#09090B]" />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/70 to-[#09090B]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#09090B]/95 via-[#09090B]/60 to-transparent"
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-medium tracking-widest uppercase text-zinc-300 mb-4 flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span>Escola de Música YTSEJAM</span>
            <span aria-hidden="true" className="text-red-500">·</span>
            <span>Sítio Cercado, Curitiba/PR</span>
          </p>

          <h1
            className="font-display font-extrabold uppercase tracking-tight text-white leading-[0.98] mb-5"
            style={{
              fontSize: 'clamp(2.65rem, 5.4vw, 4.75rem)',
              textWrap: 'balance',
            }}
          >
            Sua paixão pela música merece um palco.
          </h1>

          <p className="text-base sm:text-xl text-zinc-200 leading-relaxed max-w-2xl mb-4">
            Na YTSEJAM, você aprende seu instrumento, desenvolve sua musicalidade e transforma o
            aprendizado em experiências reais.
          </p>

          <p className="text-sm sm:text-base font-semibold text-red-400 tracking-wide mb-8">
            Muito mais que aprender a tocar. É viver a música.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#cursos"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-red-600 hover:bg-red-700 text-white text-sm font-bold tracking-wider uppercase rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Conheça nossos cursos</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onScheduleTrial}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-zinc-900/85 hover:bg-zinc-800 border border-zinc-600 text-white text-sm font-semibold tracking-wider uppercase rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
            >
              <Calendar className="w-4 h-4 text-red-500" aria-hidden="true" />
              <span>Agende uma aula experimental</span>
            </button>
          </div>
        </div>

        {/* Bottom equalizer motif & regional strip */}
        <div className="mt-12 pt-6 border-t border-zinc-800/80 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs sm:text-sm text-zinc-300">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-red-500 shrink-0" aria-hidden="true" />
            <span>
              {SCHOOL_CONFIG.addressLine} · {SCHOOL_CONFIG.neighborhood} · Curitiba/PR
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-zinc-400">
            <span>Aulas individuais</span>
            <span aria-hidden="true">·</span>
            <span>Instrumentos disponíveis na escola</span>
            <span aria-hidden="true">·</span>
            <span>Prática de bandas &amp; recitais</span>
          </div>
        </div>
      </div>
    </section>
  );
}
