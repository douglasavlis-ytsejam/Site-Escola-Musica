import {useState} from 'react';
import {MEDIA_ASSETS} from '../data/schoolConfig';

const PILLARS = [
  {
    code: '01',
    title: 'Ritmo Próprio',
    description: 'Desenvolvimento respeitando os objetivos, a idade e as preferências musicais de cada aluno.',
  },
  {
    code: '02',
    title: 'Prática Coletiva',
    description: 'Ensaios em conjunto que integram alunos de diferentes instrumentos em uma experiência real.',
  },
  {
    code: '03',
    title: 'Estrutura Completa',
    description: 'Salas equipadas com instrumentos e equipamentos para aulas e treinamentos na escola.',
  },
  {
    code: '04',
    title: 'Vivência de Palco',
    description: 'Preparação contínua para recitais semestrais diante de familiares, amigos e público.',
  },
];

export function AboutSection() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="escola" className="py-20 sm:py-24 bg-[#0D0D10] border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left institutional narrative */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-red-500 mb-3">
                Conheça a YTSEJAM
              </p>
              <h2
                className="font-display font-bold uppercase tracking-tight text-white leading-[1.02] mb-6"
                style={{fontSize: 'clamp(2rem, 3.8vw, 3.1rem)', textWrap: 'balance'}}
              >
                Mais que uma escola de música. Um espaço para desenvolver talentos.
              </h2>

              <div className="space-y-4 text-zinc-300 text-base leading-relaxed">
                <p>
                  A Escola de Música YTSEJAM nasceu da paixão pela música e do propósito de
                  proporcionar uma formação musical de qualidade.
                </p>
                <p>
                  Aqui, cada aluno desenvolve suas habilidades respeitando seu próprio ritmo,
                  seus objetivos e suas preferências musicais.
                </p>
                <p>
                  Nossa proposta une aulas individuais, acompanhamento dos professores, prática
                  coletiva, ensaios e experiências no palco.
                </p>
                <p className="text-white font-medium">
                  Acreditamos que cada nota representa uma conquista e que cada aluno tem seu
                  próprio caminho musical a construir.
                </p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.code}
                  className="p-4 rounded-lg bg-[#141419] border border-zinc-800/90"
                >
                  <div className="flex items-baseline gap-2.5 mb-1.5">
                    <span className="font-mono text-xs text-red-500 tabular-nums">{pillar.code}</span>
                    <h3 className="font-display text-lg font-bold uppercase tracking-wide text-white">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right studio photograph */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[340px] lg:min-h-0 rounded-xl overflow-hidden border border-zinc-800 bg-[#141419]">
              {!imageFailed ? (
                <img
                  src={MEDIA_ASSETS.aboutLearning}
                  alt="Professor orientando aluno durante aula prática de guitarra em estúdio musical"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-center text-zinc-400">
                  Acompanhamento individual de professores e prática musical orientada.
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-transparent to-transparent"
              />
              <div className="absolute bottom-0 inset-x-0 p-6">
                <p className="text-xs text-zinc-400 mb-1">
                  Formação para crianças, adolescentes, jovens e adultos · Fotografia ilustrativa
                </p>
                <p className="font-display text-xl sm:text-2xl font-bold uppercase text-white tracking-wide">
                  Disciplina, sensibilidade, confiança e expressão artística
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
