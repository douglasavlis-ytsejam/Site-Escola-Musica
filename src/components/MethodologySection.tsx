import {METHODOLOGY_STEPS} from '../data/schoolConfig';

export function MethodologySection() {
  return (
    <section id="metodologia" className="py-20 sm:py-24 bg-[#0D0D10] border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-red-500 mb-3">
            Nossa Metodologia
          </p>
          <h2
            className="font-display font-bold uppercase tracking-tight text-white leading-[1.02]"
            style={{fontSize: 'clamp(2rem, 3.8vw, 3.2rem)', textWrap: 'balance'}}
          >
            Aprenda, pratique, evolua e toque.
          </h2>
        </div>

        {/* 4 Stages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {METHODOLOGY_STEPS.map((item, idx) => (
            <div
              key={item.step}
              className="relative p-6 rounded-xl bg-[#131318] border border-zinc-800 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-zinc-800/80">
                  <span className="font-display text-4xl font-extrabold text-red-600 tabular-nums leading-none">
                    {item.step}
                  </span>
                  <span className="text-xs font-mono text-zinc-500">
                    Etapa {idx + 1} de 4
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Highlight Statement */}
        <div className="mt-10 p-6 sm:p-8 rounded-xl bg-[#141419] border border-zinc-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <p className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white max-w-4xl leading-tight">
            O objetivo não é apenas ensinar a tocar um instrumento, mas preparar o aluno para fazer
            música.
          </p>
          <a
            href="#contato"
            className="inline-flex items-center justify-center px-5 py-3 bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            Agendar aula experimental
          </a>
        </div>
      </div>
    </section>
  );
}
