import {UserRound} from 'lucide-react';
import {FACULTY_PROFILES} from '../data/schoolConfig';

export function FacultySection() {
  return (
    <section id="professores" className="py-20 sm:py-24 bg-[#09090B] border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-red-500 mb-3">
              Professores
            </p>
            <h2
              className="font-display font-bold uppercase tracking-tight text-white leading-[1.02]"
              style={{fontSize: 'clamp(2rem, 3.8vw, 3.2rem)', textWrap: 'balance'}}
            >
              Quem ensina também vive a música.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-zinc-400 max-w-md">
            Perfis provisórios editáveis até o preenchimento dos nomes, fotografias, formações e
            trajetórias oficiais da equipe docente da YTSEJAM.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FACULTY_PROFILES.map((member) => (
            <article
              key={member.id}
              className="rounded-xl bg-[#121216] border border-zinc-800/90 overflow-hidden flex flex-col"
            >
              <div className="relative h-56 bg-gradient-to-b from-[#1A1A22] to-[#111115] border-b border-zinc-800 flex flex-col items-center justify-center p-6 text-center">
                {member.photoUrl ? (
                  <img
                    src={member.photoUrl}
                    alt={member.displayName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <>
                    <div className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-700 flex items-center justify-center mb-3">
                      <UserRound className="w-7 h-7 text-zinc-400" aria-hidden="true" />
                    </div>
                    <span className="text-xs text-zinc-400">
                      Fotografia oficial em atualização
                    </span>
                  </>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-red-400 mb-1.5">{member.specialty}</p>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white mb-2">
                    {member.displayName}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">{member.bio}</p>
                </div>

                <div className="pt-3 border-t border-zinc-800/80">
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {member.educationAndExperience}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
