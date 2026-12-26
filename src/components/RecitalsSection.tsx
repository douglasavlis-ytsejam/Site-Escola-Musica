import {useState} from 'react';
import {CalendarDays, Film, Image as ImageIcon} from 'lucide-react';
import {MEDIA_ASSETS, RECITAL_EVENTS} from '../data/schoolConfig';

export function RecitalsSection() {
  const [selectedEdition, setSelectedEdition] = useState<'Meio do Ano' | 'Fim de Ano'>('Meio do Ano');
  const [imageFailed, setImageFailed] = useState(false);

  const activeEvent =
    RECITAL_EVENTS.find((ev) => ev.editionType === selectedEdition) ?? RECITAL_EVENTS[0];

  return (
    <section id="recitais" className="py-20 sm:py-24 bg-[#09090B] border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Main Copy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-red-500 mb-3">
              Recitais YTSEJAM
            </p>
            <h2
              className="font-display font-bold uppercase tracking-tight text-white leading-[1.02] mb-6"
              style={{fontSize: 'clamp(2.1rem, 4vw, 3.35rem)', textWrap: 'balance'}}
            >
              Do primeiro acorde ao palco. Cada conquista merece ser celebrada.
            </h2>

            <div className="space-y-4 text-zinc-300 text-base leading-relaxed">
              <p>
                A cada seis meses, a Escola de Música YTSEJAM realiza um recital musical para
                proporcionar aos alunos a oportunidade de apresentar seu desenvolvimento artístico.
              </p>
              <p>
                Os recitais permitem que cada estudante escolha músicas de sua preferência e tenha a
                experiência de executá-las diante de seus pais, familiares e responsáveis.
              </p>
              <p>
                Mais do que apresentações, esses encontros representam a evolução, a dedicação e as
                conquistas de cada aluno.
              </p>
            </div>
          </div>

          {/* Highlight Visual */}
          <div className="lg:col-span-6">
            <div className="relative h-72 sm:h-96 rounded-xl overflow-hidden border border-zinc-800 bg-[#121216]">
              {!imageFailed ? (
                <img
                  src={MEDIA_ASSETS.recitalStage}
                  alt="Aluno se apresentando no palco em recital musical diante de familiares"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-zinc-400">
                  Recitais semestrais da Escola de Música YTSEJAM.
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-black/30 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-xs text-zinc-400 mb-1">
                  Edições semestrais · Imagem ilustrativa
                </p>
                <p className="font-display text-2xl font-bold uppercase text-white tracking-wide">
                  Palco preparado para pais, familiares e convidados
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Two Visual Edition Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {RECITAL_EVENTS.map((edition) => {
            const isSelected = selectedEdition === edition.editionType;
            return (
              <div
                key={edition.id}
                className={`p-6 sm:p-8 rounded-xl border transition-colors ${
                  isSelected
                    ? 'bg-[#15151B] border-red-600/70'
                    : 'bg-[#121216] border-zinc-800 hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="text-xs font-mono text-red-500 uppercase tracking-wider">
                    {edition.editionType}
                  </span>
                  <span className="text-xs text-zinc-400">{edition.statusLabel}</span>
                </div>

                <h3 className="font-display text-3xl font-bold uppercase text-white tracking-wide mb-3">
                  {edition.title}
                </h3>

                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6">
                  {edition.description}
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedEdition(edition.editionType)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors ${
                    isSelected
                      ? 'bg-red-600 text-white'
                      : 'bg-zinc-900 border border-zinc-700 text-zinc-300 hover:text-white'
                  }`}
                >
                  <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Ver acervo de {edition.editionType}</span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Featured Quote */}
        <div className="p-6 sm:p-8 rounded-xl bg-[#131318] border border-zinc-800 text-center mb-10">
          <p className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white max-w-4xl mx-auto leading-tight">
            Cada aluno tem sua história. Cada música representa uma conquista. Cada apresentação é
            uma experiência inesquecível.
          </p>
        </div>

        {/* Expandable Future Photos & Videos Archive Slot */}
        <div className="p-6 sm:p-8 rounded-xl bg-[#101014] border border-zinc-800/90">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
            <div>
              <p className="text-xs text-red-500 font-semibold uppercase tracking-wider mb-1">
                Acervo e Próximos Registros · {activeEvent.title}
              </p>
              <h3 className="font-display text-2xl font-bold uppercase text-white">
                Fotos, vídeos e programação oficial
              </h3>
            </div>
            <span className="text-xs text-zinc-400">
              Estrutura pronta para atualização de datas e registros reais
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-5 rounded-lg bg-[#16161C] border border-zinc-800 flex items-start gap-4">
              <div className="w-10 h-10 rounded-md bg-zinc-900 border border-zinc-700 flex items-center justify-center shrink-0">
                <ImageIcon className="w-5 h-5 text-red-500" aria-hidden="true" />
              </div>
              <div>
                <h4 className="font-semibold text-white text-sm mb-1">
                  Galeria Fotográfica do {activeEvent.title}
                </h4>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  As fotografias oficiais dos alunos no palco serão adicionadas aqui após cada
                  edição do recital, preservando os registros reais da escola.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-lg bg-[#16161C] border border-zinc-800 flex items-start gap-4">
              <div className="w-10 h-10 rounded-md bg-zinc-900 border border-zinc-700 flex items-center justify-center shrink-0">
                <Film className="w-5 h-5 text-red-500" aria-hidden="true" />
              </div>
              <div>
                <h4 className="font-semibold text-white text-sm mb-1">
                  Espaço para Vídeos e Apresentações
                </h4>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  Estrutura preparada para incorporar vídeos das apresentações musicais e
                  divulgar o calendário oficial assim que confirmado pela coordenação.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
