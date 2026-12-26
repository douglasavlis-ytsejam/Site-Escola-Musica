import {useState, useEffect, type FormEvent} from 'react';
import {
  MapPin,
  MessageCircle,
  Instagram,
  Clock,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import {COURSES, SCHOOL_CONFIG} from '../data/schoolConfig';
import {LocationMap} from './LocationMap';

interface FormState {
  name: string;
  studentAge: string;
  guardianName: string;
  phone: string;
  course: string;
  experience: 'Iniciante' | 'Já possui experiência';
  message: string;
}

export function ContactSection({preselectedCourse}: {preselectedCourse: string}) {
  const [form, setForm] = useState<FormState>({
    name: '',
    studentAge: '',
    guardianName: '',
    phone: '',
    course: preselectedCourse || COURSES[0].name,
    experience: 'Iniciante',
    message: '',
  });

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedCourse) {
      setForm((prev) => ({...prev, course: preselectedCourse}));
    }
  }, [preselectedCourse]);

  const cleanWhatsappDigits = SCHOOL_CONFIG.whatsappNumber.replace(/\D/g, '');
  const hasWhatsappConfigured = cleanWhatsappDigits.length >= 10;

  const ageNumber = Number(form.studentAge);
  const showGuardianHint = form.studentAge !== '' && !Number.isNaN(ageNumber) && ageNumber < 18;

  const buildWhatsappText = (data: FormState) => {
    const lines = [
      `Olá, equipe da ${SCHOOL_CONFIG.name}! Gostaria de conhecer a escola.`,
      `• Nome: ${data.name.trim()}`,
      `• Idade do aluno: ${data.studentAge.trim()} anos`,
      ...(data.guardianName.trim() ? [`• Responsável: ${data.guardianName.trim()}`] : []),
      `• Telefone/WhatsApp: ${data.phone.trim()}`,
      `• Curso de interesse: ${data.course}`,
      `• Experiência musical: ${data.experience}`,
      ...(data.message.trim() ? [`• Mensagem: ${data.message.trim()}`] : []),
    ];
    return lines.join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!form.name.trim() || !form.studentAge.trim() || !form.phone.trim()) {
      setErrorMsg('Por favor, preencha seu nome, a idade do aluno e um telefone/WhatsApp para contato.');
      return;
    }

    const phoneDigits = form.phone.replace(/\D/g, '');
    if (phoneDigits.length < 8) {
      setErrorMsg('Informe um número de telefone ou WhatsApp válido com DDD.');
      return;
    }

    const text = buildWhatsappText(form);
    setSubmittedSummary(text);
  };

  const handleCopySummary = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  const directMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${SCHOOL_CONFIG.addressLine}, ${SCHOOL_CONFIG.neighborhood}, Curitiba - PR`
  )}`;

  return (
    <section id="contato" className="py-20 sm:py-24 bg-[#0D0D10] border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-red-500 mb-3">
            Contato e Localização
          </p>
          <h2
            className="font-display font-bold uppercase tracking-tight text-white leading-[1.02] mb-4"
            style={{fontSize: 'clamp(2rem, 3.8vw, 3.2rem)', textWrap: 'balance'}}
          >
            Sua jornada musical começa aqui.
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
            Venha conhecer a Escola de Música YTSEJAM, nossa estrutura e os cursos disponíveis.
            Será um prazer receber você e apresentar nossas possibilidades de aprendizado musical.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Address, Map & Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-xl bg-[#131318] border border-zinc-800 space-y-5">
              <div>
                <h3 className="font-display text-2xl font-bold uppercase text-white tracking-wide mb-2">
                  {SCHOOL_CONFIG.name}
                </h3>
                <div className="flex items-start gap-3 text-sm text-zinc-300">
                  <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-white">{SCHOOL_CONFIG.addressLine}</p>
                    <p>{SCHOOL_CONFIG.neighborhood}</p>
                    <p>{SCHOOL_CONFIG.cityState}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-800/80 flex items-start gap-3 text-sm text-zinc-300">
                <Clock className="w-4 h-4 text-red-500 shrink-0 mt-0.5" aria-hidden="true" />
                <p>{SCHOOL_CONFIG.serviceHours}</p>
              </div>

              <div className="pt-4 border-t border-zinc-800/80 space-y-3 text-sm text-zinc-300">
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-4 h-4 text-emerald-500 shrink-0" aria-hidden="true" />
                  <a
                    href={`https://wa.me/${cleanWhatsappDigits}?text=${encodeURIComponent(
                      'Olá! Gostaria de informações sobre os cursos da Escola de Música YTSEJAM.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-white hover:text-emerald-400 transition-colors tabular-nums"
                  >
                    WhatsApp: {SCHOOL_CONFIG.whatsappDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Instagram className="w-4 h-4 text-red-500 shrink-0" aria-hidden="true" />
                  <a
                    href={SCHOOL_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-zinc-200 hover:text-white transition-colors"
                  >
                    Instagram: {SCHOOL_CONFIG.instagramHandle}
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-800/80 flex flex-wrap gap-3">
                {hasWhatsappConfigured ? (
                  <a
                    href={`https://wa.me/${cleanWhatsappDigits}?text=${encodeURIComponent(
                      'Olá! Gostaria de informações sobre os cursos da Escola de Música YTSEJAM.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Falar pelo WhatsApp</span>
                  </a>
                ) : (
                  <a
                    href="#formulario-contato"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-100 text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-red-500" aria-hidden="true" />
                    <span>WhatsApp oficial (via formulário)</span>
                  </a>
                )}

                <a
                  href={SCHOOL_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#18181E] hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <Instagram className="w-4 h-4 text-red-500" aria-hidden="true" />
                  <span>{SCHOOL_CONFIG.instagramHandle}</span>
                </a>
              </div>
            </div>

            <LocationMap />

            <div className="flex items-center justify-between text-xs text-zinc-400 px-1">
              <span>Fácil acesso no bairro Sítio Cercado</span>
              <a
                href={directMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-red-400 hover:text-red-300 font-medium"
              >
                <span>Traçar rota</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Lead Capture Form */}
          <div
            id="formulario-contato"
            className="lg:col-span-7 p-6 sm:p-8 rounded-xl bg-[#131318] border border-zinc-800"
          >
            <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white tracking-wide mb-2">
              Agende sua visita ou aula experimental
            </h3>
            <p className="text-sm text-zinc-400 mb-6">
              Preencha seus dados abaixo para encaminhar seu interesse diretamente à equipe da
              YTSEJAM.
            </p>

            {submittedSummary ? (
              <div className="p-6 rounded-xl bg-[#18181E] border border-zinc-700 space-y-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h4 className="font-display text-2xl font-bold uppercase text-white">
                      Solicitação pronta para envio
                    </h4>
                    <p className="text-sm text-zinc-300 mt-1">
                      {hasWhatsappConfigured
                        ? `Clique no botão abaixo para enviar suas informações diretamente para o WhatsApp oficial da escola (${SCHOOL_CONFIG.whatsappDisplay}).`
                        : 'O número oficial de WhatsApp da YTSEJAM está em configuração final no sistema. Você já pode copiar o resumo abaixo ou editar os dados se precisar.'}
                    </p>
                  </div>
                </div>

                <pre className="p-4 rounded-lg bg-[#0D0D10] border border-zinc-800 text-xs text-zinc-300 whitespace-pre-wrap font-sans leading-relaxed">
                  {submittedSummary}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  {hasWhatsappConfigured && (
                    <a
                      href={`https://wa.me/${cleanWhatsappDigits}?text=${encodeURIComponent(
                        submittedSummary
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Enviar pelo WhatsApp · {SCHOOL_CONFIG.whatsappDisplay}</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                        <span>Resumo copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copiar dados</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmittedSummary(null)}
                    className="px-4 py-2.5 rounded-md border border-zinc-700 text-xs font-medium text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors"
                  >
                    Enviar outra solicitação
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                  <div className="sm:col-span-8">
                    <label
                      htmlFor="lead-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-1.5"
                    >
                      Nome *
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({...form, name: e.target.value})}
                      placeholder="Nome completo do interessado ou aluno"
                      className="w-full px-3.5 py-2.5 rounded-md bg-[#0C0C0F] border border-zinc-700 focus:border-red-500 focus:outline-none text-sm text-white placeholder:text-zinc-500"
                    />
                  </div>

                  <div className="sm:col-span-4">
                    <label
                      htmlFor="lead-age"
                      className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-1.5"
                    >
                      Idade do aluno *
                    </label>
                    <input
                      id="lead-age"
                      type="number"
                      min={3}
                      max={99}
                      required
                      value={form.studentAge}
                      onChange={(e) => setForm({...form, studentAge: e.target.value})}
                      placeholder="Ex: 14"
                      className="w-full px-3.5 py-2.5 rounded-md bg-[#0C0C0F] border border-zinc-700 focus:border-red-500 focus:outline-none text-sm text-white placeholder:text-zinc-500 tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="lead-guardian"
                      className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-1.5"
                    >
                      Nome do responsável {showGuardianHint ? '(recomendado)' : '(quando aplicável)'}
                    </label>
                    <input
                      id="lead-guardian"
                      type="text"
                      value={form.guardianName}
                      onChange={(e) => setForm({...form, guardianName: e.target.value})}
                      placeholder="Para alunos menores de 18 anos"
                      className="w-full px-3.5 py-2.5 rounded-md bg-[#0C0C0F] border border-zinc-700 focus:border-red-500 focus:outline-none text-sm text-white placeholder:text-zinc-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lead-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-1.5"
                    >
                      Telefone / WhatsApp *
                    </label>
                    <input
                      id="lead-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({...form, phone: e.target.value})}
                      placeholder="(41) 99999-9999"
                      className="w-full px-3.5 py-2.5 rounded-md bg-[#0C0C0F] border border-zinc-700 focus:border-red-500 focus:outline-none text-sm text-white placeholder:text-zinc-500 tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="lead-course"
                      className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-1.5"
                    >
                      Curso de interesse
                    </label>
                    <select
                      id="lead-course"
                      value={form.course}
                      onChange={(e) => setForm({...form, course: e.target.value})}
                      className="w-full px-3.5 py-2.5 rounded-md bg-[#0C0C0F] border border-zinc-700 focus:border-red-500 focus:outline-none text-sm text-white"
                    >
                      {COURSES.map((course) => (
                        <option key={course.id} value={course.name}>
                          {course.name}
                        </option>
                      ))}
                      <option value="Orientação para escolher o instrumento">
                        Quero orientação para escolher o instrumento
                      </option>
                    </select>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-1.5">
                      Experiência musical
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {(['Iniciante', 'Já possui experiência'] as const).map((level) => {
                        const active = form.experience === level;
                        return (
                          <button
                            key={level}
                            type="button"
                            onClick={() => setForm({...form, experience: level})}
                            className={`px-3 py-2.5 rounded-md text-xs font-semibold border transition-colors ${
                              active
                                ? 'bg-red-600/20 border-red-500 text-white'
                                : 'bg-[#0C0C0F] border-zinc-700 text-zinc-300 hover:border-zinc-500'
                            }`}
                          >
                            {level}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="lead-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-1.5"
                  >
                    Mensagem
                  </label>
                  <textarea
                    id="lead-message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({...form, message: e.target.value})}
                    placeholder="Conte seus objetivos musicais, horários de preferência ou dúvidas..."
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#0C0C0F] border border-zinc-700 focus:border-red-500 focus:outline-none text-sm text-white placeholder:text-zinc-500 resize-y"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs sm:text-sm text-red-400 font-medium">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-bold uppercase tracking-wider rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Quero conhecer a YTSEJAM</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
