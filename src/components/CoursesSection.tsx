import {useState} from 'react';
import {ArrowRight, X, CheckCircle2, Music2} from 'lucide-react';
import {COURSES, type CourseCategory, type CourseItem} from '../data/schoolConfig';
import {InstrumentArtwork} from './InstrumentArtwork';

const FILTER_OPTIONS: {id: CourseCategory; label: string}[] = [
  {id: 'todos', label: 'Todos os cursos'},
  {id: 'cordas', label: 'Cordas'},
  {id: 'teclas-percussao', label: 'Teclas & Percussão'},
  {id: 'voz-formacao', label: 'Voz, Teoria & Bandas'},
];

export function CoursesSection({
  onSelectCourseForContact,
}: {
  onSelectCourseForContact: (courseName: string) => void;
}) {
  const [activeCategory, setActiveCategory] = useState<CourseCategory>('todos');
  const [selectedCourse, setSelectedCourse] = useState<CourseItem | null>(null);

  const visibleCourses =
    activeCategory === 'todos'
      ? COURSES
      : COURSES.filter((course) => course.category === activeCategory);

  return (
    <section id="cursos" className="py-20 sm:py-24 bg-[#09090B] border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-red-500 mb-3">
              Nossos Cursos
            </p>
            <h2
              className="font-display font-bold uppercase tracking-tight text-white leading-[1.02]"
              style={{fontSize: 'clamp(2rem, 3.8vw, 3.2rem)', textWrap: 'balance'}}
            >
              Encontre seu instrumento. Descubra seu som.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar cursos por categoria"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-lg bg-[#141419] border border-zinc-800"
          >
            {FILTER_OPTIONS.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-red-500 ${
                    active
                      ? 'bg-red-600 text-white'
                      : 'text-zinc-300 hover:text-white hover:bg-zinc-800/70'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 12 Course Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {visibleCourses.map((course) => (
            <article
              key={course.id}
              className="group flex flex-col rounded-xl bg-[#121216] border border-zinc-800/90 hover:border-zinc-600 transition-colors overflow-hidden"
            >
              <div className="relative h-44 w-full border-b border-zinc-800/80 overflow-hidden">
                <InstrumentArtwork variant={course.id} />
                <div className="absolute top-3 left-3 font-mono text-xs text-zinc-400 tabular-nums">
                  {course.number}
                </div>
              </div>

              <div className="flex-1 p-5 flex flex-col justify-between gap-5">
                <div>
                  <p className="text-xs text-zinc-400 mb-1.5">{course.categoryLabel}</p>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white mb-2">
                    {course.name}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {course.shortDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedCourse(course)}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-400 hover:text-red-300 transition-colors whitespace-nowrap shrink-0 py-1.5 focus-visible:outline-2 focus-visible:outline-red-500"
                  >
                    <span>Saiba mais</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectCourseForContact(course.name)}
                    className="text-xs font-medium text-zinc-400 hover:text-white transition-colors whitespace-nowrap shrink-0 py-1.5"
                  >
                    Agendar aula
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Course Details Modal */}
      {selectedCourse && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedCourse(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="course-modal-title"
            className="relative w-full max-w-2xl rounded-xl bg-[#111115] border border-zinc-700 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-48 border-b border-zinc-800">
              <InstrumentArtwork variant={selectedCourse.id} />
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                aria-label="Fechar detalhes do curso"
                className="absolute top-4 right-4 w-10 h-10 rounded-md bg-black/70 border border-zinc-700 text-zinc-200 hover:text-white inline-flex items-center justify-center"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
              <div className="absolute bottom-4 left-6">
                <p className="text-xs text-zinc-300 flex items-center gap-2">
                  <span className="font-mono text-red-400 tabular-nums">{selectedCourse.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedCourse.categoryLabel}</span>
                </p>
                <h3
                  id="course-modal-title"
                  className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-white tracking-wide"
                >
                  {selectedCourse.name}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <p className="text-zinc-200 text-base leading-relaxed">
                {selectedCourse.shortDescription}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="p-3.5 rounded-lg bg-[#18181E] border border-zinc-800">
                  <p className="text-xs text-zinc-400 mb-1">Público indicado</p>
                  <p className="text-zinc-100 font-medium">{selectedCourse.audience}</p>
                </div>
                <div className="p-3.5 rounded-lg bg-[#18181E] border border-zinc-800">
                  <p className="text-xs text-zinc-400 mb-1">Formato na YTSEJAM</p>
                  <p className="text-zinc-100 font-medium">{selectedCourse.format}</p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-3">
                  O que você desenvolve neste curso
                </h4>
                <ul className="space-y-2.5">
                  {selectedCourse.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <CheckCircle2 className="w-4 h-4 text-red-500 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedCourse.instrumentProvided && (
                <div className="flex items-center gap-3 p-3.5 rounded-lg bg-zinc-900/90 border border-zinc-800 text-xs sm:text-sm text-zinc-300">
                  <Music2 className="w-4 h-4 text-red-500 shrink-0" aria-hidden="true" />
                  <span>
                    A YTSEJAM disponibiliza instrumentos na escola para suas aulas e treinamentos.
                  </span>
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedCourse(null)}
                  className="px-4 py-2.5 rounded-md border border-zinc-700 text-sm font-medium text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors"
                >
                  Fechar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const name = selectedCourse.name;
                    setSelectedCourse(null);
                    onSelectCourseForContact(name);
                  }}
                  className="px-5 py-2.5 rounded-md bg-red-600 hover:bg-red-700 text-white text-sm font-bold uppercase tracking-wider transition-colors"
                >
                  Quero fazer aula de {selectedCourse.name}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
