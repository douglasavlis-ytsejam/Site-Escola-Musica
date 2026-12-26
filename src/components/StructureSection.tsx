import {useState, useEffect} from 'react';
import {Maximize2, X, Speaker} from 'lucide-react';
import {SCHOOL_ROOMS, type SchoolRoom} from '../data/schoolConfig';
import {RoomSchematicArtwork} from './InstrumentArtwork';

export function StructureSection() {
  const [zoomedRoom, setZoomedRoom] = useState<SchoolRoom | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setZoomedRoom(null);
      }
    };
    if (zoomedRoom) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomedRoom]);

  return (
    <section id="estrutura" className="py-20 sm:py-24 bg-[#09090B] border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-red-500 mb-3">
            Estrutura da Escola
          </p>
          <h2
            className="font-display font-bold uppercase tracking-tight text-white leading-[1.02] mb-5"
            style={{fontSize: 'clamp(2rem, 3.8vw, 3.2rem)', textWrap: 'balance'}}
          >
            Uma estrutura preparada para sua evolução musical.
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed mb-3">
            Na YTSEJAM, o aluno encontra os instrumentos, os equipamentos e os ambientes
            necessários para desenvolver suas habilidades e vivenciar a música na prática.
          </p>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            A escola disponibiliza instrumentos para as aulas individuais e para os treinamentos
            realizados dentro da própria escola.
          </p>
        </div>

        {/* Highlight Banner */}
        <div className="mb-10 p-5 sm:p-6 rounded-xl bg-[#141419] border border-red-900/50 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="w-11 h-11 rounded-lg bg-red-600/15 border border-red-600/30 flex items-center justify-center shrink-0">
            <Speaker className="w-5 h-5 text-red-500" aria-hidden="true" />
          </div>
          <p className="text-sm sm:text-base font-medium text-zinc-100 leading-relaxed">
            A YTSEJAM disponibiliza instrumentos e equipamentos para que o aluno possa aproveitar as
            aulas e realizar treinamentos dentro da escola, proporcionando melhores condições para
            seu desenvolvimento musical.
          </p>
        </div>

        {/* 8 Rooms Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SCHOOL_ROOMS.map((room) => {
            const showPhoto = Boolean(room.imageUrl && !failedImages[room.id]);

            return (
              <article
                key={room.id}
                className="group rounded-xl bg-[#121216] border border-zinc-800/90 hover:border-zinc-600 transition-colors overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setZoomedRoom(room)}
                  className="relative h-48 w-full overflow-hidden border-b border-zinc-800 text-left focus-visible:outline-2 focus-visible:outline-red-500"
                  aria-label={`Ampliar visualização de ${room.name}`}
                >
                  {showPhoto ? (
                    <img
                      src={room.imageUrl}
                      alt={`${room.name} – imagem ilustrativa de referência`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({...prev, [room.id]: true}))
                      }
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <RoomSchematicArtwork variant={room.artworkVariant} />
                  )}

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20"
                  />

                  <span className="absolute top-3 left-3 font-mono text-xs text-zinc-300 tabular-nums">
                    {room.number}
                  </span>

                  <span className="absolute top-3 right-3 w-8 h-8 rounded-md bg-black/70 border border-zinc-700 text-zinc-200 inline-flex items-center justify-center opacity-85 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white mb-2">
                      {room.name}
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed">{room.description}</p>
                  </div>

                  <p className="mt-4 pt-3 border-t border-zinc-800/80 text-xs text-zinc-400">
                    {room.equipmentSummary}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-zinc-500">
          Nota: Os registros atuais representam visualmente os ambientes planejados da escola e
          estão preparados para substituição pelas fotografias oficiais da sede YTSEJAM.
        </p>
      </div>

      {/* Room Zoom Lightbox Modal */}
      {zoomedRoom && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
          onClick={() => setZoomedRoom(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="room-lightbox-title"
            className="relative w-full max-w-3xl rounded-xl bg-[#111115] border border-zinc-700 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 sm:h-96 bg-[#0B0B0E]">
              {zoomedRoom.imageUrl && !failedImages[zoomedRoom.id] ? (
                <img
                  src={zoomedRoom.imageUrl}
                  alt={zoomedRoom.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <RoomSchematicArtwork variant={zoomedRoom.artworkVariant} />
              )}

              <button
                type="button"
                onClick={() => setZoomedRoom(null)}
                aria-label="Fechar ampliação do ambiente"
                className="absolute top-4 right-4 w-11 h-11 rounded-md bg-black/75 border border-zinc-700 text-white inline-flex items-center justify-center hover:bg-zinc-900"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs text-zinc-400 mb-1 flex items-center gap-2">
                <span className="font-mono text-red-500 tabular-nums">{zoomedRoom.number}</span>
                <span aria-hidden="true">·</span>
                <span>Estrutura YTSEJAM</span>
                {zoomedRoom.isIllustrativeReference && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Visualização ilustrativa</span>
                  </>
                )}
              </p>
              <h3
                id="room-lightbox-title"
                className="font-display text-3xl font-bold uppercase text-white mb-3"
              >
                {zoomedRoom.name}
              </h3>
              <p className="text-zinc-200 text-base leading-relaxed mb-3">
                {zoomedRoom.description}
              </p>
              <p className="text-sm text-zinc-400">{zoomedRoom.equipmentSummary}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
