export interface SchoolConfig {
  name: string;
  shortName: string;
  logoUrl: string;
  addressLine: string;
  neighborhood: string;
  cityState: string;
  fullAddress: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  instagramHandle: string;
  instagramUrl: string;
  serviceHours: string;
  email: string;
}

/**
 * Configuração central editável da Escola de Música YTSEJAM.
 * Atualize o número oficial de WhatsApp, Instagram, horários e fotos reais aqui.
 */
export const SCHOOL_CONFIG: SchoolConfig = {
  name: 'Escola de Música YTSEJAM',
  shortName: 'YTSEJAM',
  logoUrl: '/assets/aistudio/Logo_Escola_00a1512b.jpg',
  addressLine: 'Rua São José dos Pinhais, 1661',
  neighborhood: 'Bairro Sítio Cercado',
  cityState: 'Curitiba – Paraná',
  fullAddress: 'Rua São José dos Pinhais, 1661 – Bairro Sítio Cercado – Curitiba/PR',
  whatsappNumber: '554188195198',
  whatsappDisplay: '(41) 8819-5198',
  instagramHandle: '@ytsejammusic',
  instagramUrl:
    'https://www.instagram.com/ytsejammusic?utm_source=ig_web_button_share_sheet&knvt=ZDNlZDc0MzIxNw==',
  serviceHours: 'Atendimento presencial e agendamento de aulas experimentais sob consulta',
  email: '',
};

export const MEDIA_ASSETS = {
  heroStage: '/src/assets/images/hero_stage_band_1797601609031.jpg',
  aboutLearning: '/src/assets/images/about_music_learning_1797601612261.jpg',
  bandPractice: '/src/assets/images/band_practice_session_1797601610451.jpg',
  recitalStage: '/src/assets/images/recital_stage_performance_1797601610565.jpg',
  studioDrums: '/src/assets/images/studio_drums_room_1797601610416.jpg',
  stringsVocal: '/src/assets/images/strings_vocal_studio_1797601613070.jpg',
};

export type CourseCategory = 'todos' | 'cordas' | 'teclas-percussao' | 'voz-formacao';

export type InstrumentArtworkId =
  | 'guitarra'
  | 'baixo'
  | 'violao'
  | 'bateria'
  | 'piano'
  | 'violino'
  | 'violoncelo'
  | 'viola'
  | 'teoria'
  | 'canto'
  | 'musicalizacao'
  | 'bandas';

export interface CourseItem {
  id: InstrumentArtworkId;
  number: string;
  name: string;
  category: Exclude<CourseCategory, 'todos'>;
  categoryLabel: string;
  shortDescription: string;
  audience: string;
  format: string;
  highlights: string[];
  instrumentProvided: boolean;
}

export const COURSES: CourseItem[] = [
  {
    id: 'guitarra',
    number: '01',
    name: 'Guitarra',
    category: 'cordas',
    categoryLabel: 'Cordas & Amplificação',
    shortDescription: 'Técnica, acordes, escalas, improvisação, solos e repertório.',
    audience: 'Iniciantes ao avançado · Crianças, jovens e adultos',
    format: 'Aulas individuais + prática coletiva opcional',
    highlights: [
      'Domínio de palhetada, ligados, bends e digitação',
      'Construção de acordes, escalas e improvisação musical',
      'Timbragem, pedais e aplicação prática em banda',
      'Repertório personalizado respeitando o gosto do aluno',
    ],
    instrumentProvided: true,
  },
  {
    id: 'baixo',
    number: '02',
    name: 'Baixo',
    category: 'cordas',
    categoryLabel: 'Cordas & Groove',
    shortDescription: 'Ritmo, harmonia, grooves, técnicas e acompanhamento musical.',
    audience: 'Iniciantes ao avançado · Jovens e adultos',
    format: 'Aulas individuais + integração rítmica',
    highlights: [
      'Pizzicato, slap, condução rítmica e precisão de tempo',
      'Conexão entre bateria e harmonia da banda',
      'Criação de linhas de baixo e leitura de cifras',
      'Prática com amplificação dedicada na escola',
    ],
    instrumentProvided: true,
  },
  {
    id: 'violao',
    number: '03',
    name: 'Violão',
    category: 'cordas',
    categoryLabel: 'Cordas Acústicas',
    shortDescription: 'Acordes, ritmos, dedilhados, leitura musical e repertório.',
    audience: 'Todas as idades · Do primeiro acorde ao solo',
    format: 'Aulas individuais no ritmo do aluno',
    highlights: [
      'Postura, batidas, levadas brasileiras e pop/rock',
      'Dedilhados, arpejos e independência das mãos',
      'Leitura de cifras, tablaturas e partituras',
      'Desenvolvimento do repertório escolhido pelo aluno',
    ],
    instrumentProvided: true,
  },
  {
    id: 'bateria',
    number: '04',
    name: 'Bateria & Cajon',
    category: 'teclas-percussao',
    categoryLabel: 'Percussão & Ritmo',
    shortDescription: 'Coordenação, ritmo, técnica, levadas e desenvolvimento musical.',
    audience: 'Crianças, adolescentes, jovens e adultos',
    format: 'Sala acusticamente preparada com bateria completa',
    highlights: [
      'Coordenação motora, independência de membros e metrônomo',
      'Rudimentos, viradas, dinâmica e controle de baquetas',
      'Levadas de rock, pop, MPB e formatos acústicos no cajon',
      'Preparação rítmica para tocar em banda e no palco',
    ],
    instrumentProvided: true,
  },
  {
    id: 'piano',
    number: '05',
    name: 'Piano & Teclado',
    category: 'teclas-percussao',
    categoryLabel: 'Teclas & Harmonia',
    shortDescription: 'Teoria musical, escalas, acordes, leitura e interpretação.',
    audience: 'Crianças a partir da iniciação até adultos',
    format: 'Aulas individuais em sala equipada com teclas',
    highlights: [
      'Independência das mãos, dedilhado e expressão dinâmica',
      'Formação de acordes, inversões e campo harmônico',
      'Leitura de partituras e acompanhamento por cifras',
      'Repertório erudito, contemporâneo e popular',
    ],
    instrumentProvided: true,
  },
  {
    id: 'violino',
    number: '06',
    name: 'Violino',
    category: 'cordas',
    categoryLabel: 'Cordas Clássicas',
    shortDescription: 'Técnica de arco, afinação, postura, leitura de partituras e repertório.',
    audience: 'Crianças, jovens e adultos',
    format: 'Aulas individuais em sala de cordas clássicas',
    highlights: [
      'Postura correta, condução de arco e sonoridade limpa',
      'Percepção auditiva para afinação precisa',
      'Leitura de partitura em clave de sol e articulações',
      'Repertório progressivo solo e em conjunto de cordas',
    ],
    instrumentProvided: true,
  },
  {
    id: 'violoncelo',
    number: '07',
    name: 'Violoncelo',
    category: 'cordas',
    categoryLabel: 'Cordas Clássicas',
    shortDescription: 'Técnica instrumental, postura, arco, leitura musical e interpretação.',
    audience: 'Iniciantes e estudantes em evolução',
    format: 'Aulas individuais com instrumento disponível na escola',
    highlights: [
      'Ergonomia, pegada de arco e projeção sonora',
      'Leitura em clave de fá e afinação expressiva',
      'Técnica de mão esquerda, mudanças de posição e vibrato',
      'Interpretação solo e prática em música de câmara',
    ],
    instrumentProvided: true,
  },
  {
    id: 'viola',
    number: '08',
    name: 'Viola de Arco',
    category: 'cordas',
    categoryLabel: 'Cordas Clássicas',
    shortDescription: 'Técnica de arco, leitura musical, afinação e repertório de conjunto.',
    audience: 'Jovens e adultos iniciantes ou experientes',
    format: 'Aulas individuais em sala dedicada a cordas clássicas',
    highlights: [
      'Domínio da clave de dó e leitura musical aplicada',
      'Controle de arco, peso, velocidade e timbragem grave',
      'Afinação e integração harmônica em naipes de cordas',
      'Repertório clássico, camerístico e contemporâneo',
    ],
    instrumentProvided: true,
  },
  {
    id: 'teoria',
    number: '09',
    name: 'Teoria Musical',
    category: 'voz-formacao',
    categoryLabel: 'Fundamentos & Percepção',
    shortDescription: 'Leitura de partituras, ritmo, harmonia, escalas, intervalos e percepção musical.',
    audience: 'Complemento ideal para qualquer instrumentista ou cantor',
    format: 'Aulas estruturadas conforme o nível do aluno',
    highlights: [
      'Leitura rítmica, solfejo e reconhecimento de intervalos',
      'Estruturação de escalas, modos e harmonia funcional',
      'Treinamento auditivo e percepção melódica/harmônica',
      'Base sólida para compor, arranjar e improvisar',
    ],
    instrumentProvided: false,
  },
  {
    id: 'canto',
    number: '10',
    name: 'Canto & Técnica Vocal',
    category: 'voz-formacao',
    categoryLabel: 'Voz & Expressão',
    shortDescription: 'Respiração, afinação, interpretação, extensão vocal e desenvolvimento da voz.',
    audience: 'Crianças, jovens e adultos · Todos os estilos',
    format: 'Sala com tratamento acústico e microfonação',
    highlights: [
      'Apoio respiratório, projeção e saúde vocal',
      'Afinação, extensão, ressonância e controle de registros',
      'Técnica de microfone, presença e interpretação de palco',
      'Preparação vocal para ensaios em banda e recitais',
    ],
    instrumentProvided: true,
  },
  {
    id: 'musicalizacao',
    number: '11',
    name: 'Musicalização Infantil',
    category: 'voz-formacao',
    categoryLabel: 'Iniciação Musical',
    shortDescription:
      'Desenvolvimento musical por meio de atividades lúdicas, percepção sonora, ritmo e primeiros contatos com a música.',
    audience: 'Público infantil em fase de descoberta musical',
    format: 'Atividades lúdicas, rítmicas e sensoriais guiadas',
    highlights: [
      'Desenvolvimento da coordenação, escuta ativa e ritmo',
      'Primeiro contato natural com diversos instrumentos',
      'Socialização, concentração e confiança artística',
      'Base afetiva e lúdica para futuros estudos instrumentais',
    ],
    instrumentProvided: true,
  },
  {
    id: 'bandas',
    number: '12',
    name: 'Prática de Bandas',
    category: 'voz-formacao',
    categoryLabel: 'Conjunto & Palco',
    shortDescription: 'Ensaios coletivos, integração entre instrumentos, repertório e preparação para apresentações.',
    audience: 'Alunos de diferentes instrumentos e níveis',
    format: 'Ensaios coletivos orientados em sala de ensaio e palco',
    highlights: [
      'Vivência real de ensaio com outros músicos da escola',
      'Escuta coletiva, dinâmica de grupo e precisão rítmica',
      'Montagem de arranjos e repertório para apresentações',
      'Preparação direta para os recitais semestrais da YTSEJAM',
    ],
    instrumentProvided: true,
  },
];

export interface MethodologyStep {
  step: string;
  title: string;
  description: string;
}

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    step: '01',
    title: 'Aprendizado Individual',
    description:
      'O aluno desenvolve conhecimentos técnicos e musicais com acompanhamento individual de um professor.',
  },
  {
    step: '02',
    title: 'Desenvolvimento Musical',
    description:
      'Evolução técnica, percepção musical, leitura, interpretação e execução do repertório escolhido pelo aluno.',
  },
  {
    step: '03',
    title: 'Prática Coletiva',
    description:
      'Oportunidade de participar de ensaios e desenvolver a capacidade de tocar em conjunto com outros músicos.',
  },
  {
    step: '04',
    title: 'Experiência de Palco',
    description:
      'Preparação para apresentações musicais, desenvolvendo confiança, presença de palco e experiência artística.',
  },
];

export interface SchoolRoom {
  id: string;
  number: string;
  name: string;
  description: string;
  equipmentSummary: string;
  imageUrl?: string;
  isIllustrativeReference: boolean;
  artworkVariant: 'ensaio' | 'cordas-pop' | 'baixo' | 'teclas' | 'bateria' | 'canto' | 'cordas-classicas' | 'auditorio';
}

export const SCHOOL_ROOMS: SchoolRoom[] = [
  {
    id: 'sala-ensaio',
    number: '01',
    name: 'Sala de Ensaio',
    description:
      'Espaço preparado para ensaios individuais e coletivos, integração entre músicos e prática de repertório.',
    equipmentSummary: 'Sistema de PA, amplificadores, bateria e microfonação para prática em conjunto.',
    imageUrl: MEDIA_ASSETS.bandPractice,
    isIllustrativeReference: true,
    artworkVariant: 'ensaio',
  },
  {
    id: 'sala-guitarra-violao',
    number: '02',
    name: 'Sala de Guitarra e Violão',
    description: 'Ambiente equipado para aulas e desenvolvimento técnico dos instrumentos de cordas.',
    equipmentSummary: 'Guitarras, violões, amplificadores e suporte técnico disponíveis para os alunos.',
    isIllustrativeReference: true,
    artworkVariant: 'cordas-pop',
  },
  {
    id: 'sala-baixo',
    number: '03',
    name: 'Sala de Baixo',
    description: 'Ambiente preparado para estudo, execução e desenvolvimento das técnicas de contrabaixo.',
    equipmentSummary: 'Contrabaixos e amplificação dedicada para definição de graves e estudo rítmico.',
    isIllustrativeReference: true,
    artworkVariant: 'baixo',
  },
  {
    id: 'sala-piano-teclado',
    number: '04',
    name: 'Sala de Piano e Teclado',
    description: 'Espaço dedicado ao desenvolvimento musical e aprendizado dos instrumentos de teclas.',
    equipmentSummary: 'Teclados/pianos preparados para técnica pianística, harmonia e leitura musical.',
    isIllustrativeReference: true,
    artworkVariant: 'teclas',
  },
  {
    id: 'sala-bateria',
    number: '05',
    name: 'Sala de Bateria',
    description: 'Ambiente preparado para aulas, exercícios de coordenação, ritmos e técnicas de bateria.',
    equipmentSummary: 'Bateria acústica, pratos, metrônomo e tratamento acústico para estudo preciso.',
    imageUrl: MEDIA_ASSETS.studioDrums,
    isIllustrativeReference: true,
    artworkVariant: 'bateria',
  },
  {
    id: 'sala-canto',
    number: '06',
    name: 'Sala de Canto',
    description: 'Ambiente com tratamento acústico, preparado para aulas de canto, técnica vocal e interpretação.',
    equipmentSummary: 'Tratamento acústico, microfone condensador/dinâmico e apoio harmônico.',
    isIllustrativeReference: true,
    artworkVariant: 'canto',
  },
  {
    id: 'sala-cordas-classicas',
    number: '07',
    name: 'Sala de Instrumentos de Cordas Clássicas',
    description: 'Espaço destinado ao aprendizado de violino, viola de arco e violoncelo.',
    equipmentSummary: 'Instrumentos de cordas friccionadas, estantes de partitura e ambiente acusticamente equilibrado.',
    imageUrl: MEDIA_ASSETS.stringsVocal,
    isIllustrativeReference: true,
    artworkVariant: 'cordas-classicas',
  },
  {
    id: 'auditorio-palco',
    number: '08',
    name: 'Auditório com Palco',
    description:
      'Espaço para apresentações, ensaios e treinamentos com estrutura de palco e equipamentos utilizados em shows.',
    equipmentSummary: 'Palco equipado com iluminação cênica, sonorização ao vivo e espaço para público.',
    imageUrl: MEDIA_ASSETS.recitalStage,
    isIllustrativeReference: true,
    artworkVariant: 'auditorio',
  },
];

export interface RecitalEventSlot {
  id: string;
  editionType: 'Meio do Ano' | 'Fim de Ano';
  title: string;
  statusLabel: string;
  description: string;
  mediaType: 'photo' | 'video-ready';
  imageUrl?: string;
}

export const RECITAL_EVENTS: RecitalEventSlot[] = [
  {
    id: 'recital-meio-ano',
    editionType: 'Meio do Ano',
    title: 'Recital de Meio do Ano',
    statusLabel: 'Calendário semestral · Data oficial a confirmar',
    description:
      'Um encontro musical para celebrar o desenvolvimento dos alunos e apresentar ao público o trabalho realizado durante o primeiro período do ano.',
    mediaType: 'photo',
    imageUrl: MEDIA_ASSETS.recitalStage,
  },
  {
    id: 'recital-fim-ano',
    editionType: 'Fim de Ano',
    title: 'Recital de Fim de Ano',
    statusLabel: 'Calendário semestral · Data oficial a confirmar',
    description:
      'Uma grande celebração musical para reunir alunos, professores, familiares e amigos, encerrando o ciclo anual de aprendizagem com apresentações especiais.',
    mediaType: 'video-ready',
    imageUrl: MEDIA_ASSETS.heroStage,
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  imageUrl: string;
  aspectClass: string;
  isIllustrative: boolean;
  mediaKind: 'Foto' | 'Vídeo (Em breve)';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Apresentações no Palco',
    category: 'Palco & Shows',
    caption: 'Vivência real de palco com iluminação cênica, banda completa e sonorização profissional.',
    imageUrl: MEDIA_ASSETS.heroStage,
    aspectClass: 'md:col-span-2 md:row-span-2',
    isIllustrative: true,
    mediaKind: 'Foto',
  },
  {
    id: 'gal-2',
    title: 'Acompanhamento Individual',
    category: 'Aulas na Escola',
    caption: 'Professores orientando cada etapa técnica e musical respeitando o ritmo do estudante.',
    imageUrl: MEDIA_ASSETS.aboutLearning,
    aspectClass: 'md:col-span-1 md:row-span-1',
    isIllustrative: true,
    mediaKind: 'Foto',
  },
  {
    id: 'gal-3',
    title: 'Ensaios Coletivos',
    category: 'Prática de Bandas',
    caption: 'Integração entre guitarra, baixo, bateria e voz durante os ensaios em grupo.',
    imageUrl: MEDIA_ASSETS.bandPractice,
    aspectClass: 'md:col-span-1 md:row-span-1',
    isIllustrative: true,
    mediaKind: 'Foto',
  },
  {
    id: 'gal-4',
    title: 'Sala de Bateria e Acústica',
    category: 'Estrutura Física',
    caption: 'Ambientes preparados com instrumentos e tratamento acústico para aulas e treinamentos.',
    imageUrl: MEDIA_ASSETS.studioDrums,
    aspectClass: 'md:col-span-1 md:row-span-1',
    isIllustrative: true,
    mediaKind: 'Foto',
  },
  {
    id: 'gal-5',
    title: 'Recitais Semestrais',
    category: 'Recitais YTSEJAM',
    caption: 'Momentos de conquista diante de pais, familiares e responsáveis.',
    imageUrl: MEDIA_ASSETS.recitalStage,
    aspectClass: 'md:col-span-1 md:row-span-1',
    isIllustrative: true,
    mediaKind: 'Foto',
  },
  {
    id: 'gal-6',
    title: 'Cordas Clássicas, Piano e Voz',
    category: 'Formação Musical',
    caption: 'Espaço dedicado ao refinamento técnico, leitura musical e expressão vocal.',
    imageUrl: MEDIA_ASSETS.stringsVocal,
    aspectClass: 'md:col-span-2 md:row-span-1',
    isIllustrative: true,
    mediaKind: 'Foto',
  },
];

export interface FacultyProfile {
  id: string;
  isProvisional: boolean;
  displayName: string;
  specialty: string;
  bio: string;
  educationAndExperience: string;
  photoUrl?: string;
}

/**
 * Estrutura editável de professores.
 * Nenhum nome, formação ou qualificação fictícia foi inventado:
 * substitua os campos provisórios pelos dados oficiais da equipe YTSEJAM.
 */
export const FACULTY_PROFILES: FacultyProfile[] = [
  {
    id: 'prof-1',
    isProvisional: true,
    displayName: 'Perfil Docente 01 (Editável)',
    specialty: 'Guitarra · Violão · Prática de Bandas',
    bio: 'Espaço reservado para a biografia oficial do(a) professor(a) responsável pelo ensino de guitarra, violão e orientação de repertório.',
    educationAndExperience: 'Formação acadêmica e trajetória profissional a serem inseridas pela coordenação da YTSEJAM.',
  },
  {
    id: 'prof-2',
    isProvisional: true,
    displayName: 'Perfil Docente 02 (Editável)',
    specialty: 'Bateria & Cajon · Baixo · Rítmica',
    bio: 'Espaço reservado para a biografia oficial do(a) professor(a) dedicado(a) à coordenação rítmica, bateria, cajon e grooves em conjunto.',
    educationAndExperience: 'Formação acadêmica e trajetória profissional a serem inseridas pela coordenação da YTSEJAM.',
  },
  {
    id: 'prof-3',
    isProvisional: true,
    displayName: 'Perfil Docente 03 (Editável)',
    specialty: 'Piano & Teclado · Teoria Musical',
    bio: 'Espaço reservado para a biografia oficial do(a) professor(a) de teclas, leitura de partituras, harmonia e percepção musical.',
    educationAndExperience: 'Formação acadêmica e trajetória profissional a serem inseridas pela coordenação da YTSEJAM.',
  },
  {
    id: 'prof-4',
    isProvisional: true,
    displayName: 'Perfil Docente 04 (Editável)',
    specialty: 'Canto · Cordas Clássicas · Musicalização',
    bio: 'Espaço reservado para a biografia oficial do(a) professor(a) de técnica vocal, violino, violoncelo, viola de arco e musicalização infantil.',
    educationAndExperience: 'Formação acadêmica e trajetória profissional a serem inseridas pela coordenação da YTSEJAM.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Preciso saber tocar algum instrumento para começar?',
    answer:
      'Não. Os cursos atendem alunos iniciantes e também aqueles que já possuem experiência musical.',
  },
  {
    id: 'faq-2',
    question: 'A escola atende crianças e adultos?',
    answer:
      'Sim. A escola oferece cursos para diferentes idades, respeitando as necessidades e o desenvolvimento de cada aluno.',
  },
  {
    id: 'faq-3',
    question: 'Preciso ter meu próprio instrumento?',
    answer:
      'Não é necessário possuir instrumento para realizar as aulas na escola. A YTSEJAM disponibiliza instrumentos para as aulas individuais e treinamentos realizados em suas dependências.',
  },
  {
    id: 'faq-4',
    question: 'As aulas são individuais?',
    answer:
      'A escola oferece aulas individuais e também atividades de prática musical coletiva, conforme a modalidade e disponibilidade.',
  },
  {
    id: 'faq-5',
    question: 'O que é a prática de bandas?',
    answer:
      'É uma oportunidade de desenvolver a experiência de tocar em conjunto com outros músicos, trabalhando repertório, ritmo e integração musical.',
  },
  {
    id: 'faq-6',
    question: 'A escola realiza apresentações?',
    answer:
      'Sim. A cada seis meses são realizados recitais para que os alunos apresentem músicas de sua escolha aos familiares e responsáveis.',
  },
  {
    id: 'faq-7',
    question: 'Posso escolher as músicas que desejo aprender?',
    answer:
      'O repertório pode ser trabalhado considerando os objetivos, interesses e nível de desenvolvimento musical do aluno, em conjunto com o professor.',
  },
  {
    id: 'faq-8',
    question: 'Onde fica a escola?',
    answer: 'Na Rua São José dos Pinhais, 1661, Bairro Sítio Cercado, Curitiba/PR.',
  },
];
