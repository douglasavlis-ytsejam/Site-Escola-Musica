import {useState} from 'react';
import {Users, ArrowRight} from 'lucide-react';
import {MEDIA_ASSETS} from '../data/schoolConfig';

export function BandPracticeSection({
  onJoinBandPractice,
}: {
  onJoinBandPractice: () => void;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="bandas" className="py-20 sm:py-24 bg-[#0D0D10] border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left visual */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[320px] lg:min-h-[420px] rounded-xl overflow-hidden border border-zinc-800 bg-[#141419]">
              {!imageFailed ? (
                <img
                  src={MEDIA_ASSETS.bandPractice}
                  alt="Músicos ensaiando juntos em sala de prática de bandas"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-zinc-400">
                  Ensaios coletivos e integração entre instrumentos na YTSEJAM.
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#09090B]/85 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-300">
                <span>Ensaios coletivos · Guitarra, Baixo, Bateria, Teclas &amp; Voz</span>
                <span className="text-zinc-400">Imagem ilustrativa</span>
              </div>
            </div>
          </div>

          {/* Right copy + CTA */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-red-500 mb-3">
              Prática de Bandas
            </p>
            <h2
              className="font-display font-bold uppercase tracking-tight text-white leading-[1.02] mb-6"
              style={{fontSize: 'clamp(2rem, 3.6vw, 3rem)', textWrap: 'balance'}}
            >
              A música fica ainda melhor quando tocamos juntos.
            </h2>

            <div className="space-y-4 text-zinc-300 text-base leading-relaxed mb-8">
              <p>
                A prática musical em conjunto proporciona experiências fundamentais para o
                desenvolvimento de um músico.
              </p>
              <p>
                Na YTSEJAM, os alunos têm a oportunidade de participar de ensaios coletivos,
                conhecer outros instrumentos, desenvolver percepção musical, trabalhar ritmo,
                harmonia e aprender a executar músicas em grupo.
              </p>
              <p className="text-white font-medium">
                É o momento de colocar em prática tudo aquilo que foi desenvolvido nas aulas
                individuais.
              </p>
            </div>

            <div>
              <button
                type="button"
                onClick={onJoinBandPractice}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-bold uppercase tracking-wider rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Users className="w-4 h-4" aria-hidden="true" />
                <span>Quero participar da Prática de Bandas</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
