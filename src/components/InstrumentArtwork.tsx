import type {InstrumentArtworkId} from '../data/schoolConfig';

export function InstrumentArtwork({
  variant,
  className = '',
}: {
  variant: InstrumentArtworkId;
  className?: string;
}) {
  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#16161B] via-[#101014] to-[#0A0A0D] flex items-center justify-center ${className}`}
    >
      {/* Subtle acoustic studio grid & radial glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'radial-gradient(circle at 75% 25%, rgba(220,38,38,0.22), transparent 55%), linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 28px 28px, 28px 28px',
        }}
      />

      {/* Bespoke instrument illustration per course */}
      <svg
        viewBox="0 0 240 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-44 h-28 transition-transform duration-300 group-hover:scale-105"
        aria-hidden="true"
      >
        {variant === 'guitarra' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M52 104c-12-8-14-26-4-36 8-8 20-6 28-14 6-6 6-16 14-20 8-4 17 2 18 11 1 8-7 13-4 19 3 6 14 4 19 12 6 9 1 24-11 31-14 8-35 9-60-3z"
              fill="#1E1E24"
              stroke="#D4D4D8"
              strokeWidth="2"
            />
            <line x1="108" y1="62" x2="196" y2="20" stroke="#F4F4F5" strokeWidth="5" />
            <line x1="108" y1="62" x2="196" y2="20" stroke="#DC2626" strokeWidth="1.5" />
            <rect x="64" y="76" width="14" height="7" rx="1.5" transform="rotate(-25 64 76)" fill="#DC2626" />
            <rect x="81" y="68" width="14" height="7" rx="1.5" transform="rotate(-25 81 68)" fill="#A1A1AA" />
            <circle cx="198" cy="19" r="6" fill="#27272A" stroke="#D4D4D8" strokeWidth="1.8" />
            <path d="M36 122h168" stroke="#DC2626" strokeOpacity="0.4" strokeWidth="1.2" strokeDasharray="3 4" />
          </g>
        )}

        {variant === 'baixo' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M46 105c-11-10-12-27-1-38 9-9 22-5 30-14 7-8 6-22 15-24 8-2 13 7 12 16-1 8-6 12-3 18 4 7 16 7 20 16 5 11-3 26-16 32-16 7-39 7-57-6z"
              fill="#1E1E24"
              stroke="#D4D4D8"
              strokeWidth="2"
            />
            <line x1="104" y1="61" x2="206" y2="18" stroke="#F4F4F5" strokeWidth="6" />
            <line x1="104" y1="60" x2="206" y2="17" stroke="#A1A1AA" strokeWidth="1" />
            <line x1="106" y1="63" x2="207" y2="20" stroke="#DC2626" strokeWidth="1.4" />
            <rect x="70" y="74" width="18" height="8" rx="1.5" transform="rotate(-23 70 74)" fill="#DC2626" />
            <circle cx="84" cy="94" r="3" fill="#E4E4E7" />
            <circle cx="94" cy="90" r="3" fill="#E4E4E7" />
            <path d="M40 124q20-12 40 0t40 0t40 0t40 0" stroke="#DC2626" strokeWidth="1.5" strokeOpacity="0.6" />
          </g>
        )}

        {variant === 'violao' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M72 48c-16 0-26 11-24 23 2 9 10 12 10 18 0 7-14 11-16 23-2 16 12 27 30 27s32-11 30-27c-2-12-16-16-16-23 0-6 8-9 10-18 2-12-8-23-24-23z"
              fill="#221D1B"
              stroke="#D4D4D8"
              strokeWidth="2"
              transform="rotate(52 92 85)"
            />
            <circle cx="88" cy="84" r="13" fill="#09090B" stroke="#DC2626" strokeWidth="2" />
            <line x1="98" y1="76" x2="192" y2="24" stroke="#E4E4E7" strokeWidth="5" />
            <line x1="58" y1="104" x2="192" y2="24" stroke="#A1A1AA" strokeWidth="1.2" />
            <rect x="52" y="96" width="8" height="20" rx="1.5" transform="rotate(-30 52 96)" fill="#DC2626" />
          </g>
        )}

        {variant === 'bateria' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <circle cx="120" cy="94" r="32" fill="#18181D" stroke="#F4F4F5" strokeWidth="2.5" />
            <circle cx="120" cy="94" r="24" fill="#0D0D10" stroke="#DC2626" strokeWidth="1.5" />
            <rect x="70" y="64" width="26" height="22" rx="3" fill="#23232A" stroke="#D4D4D8" strokeWidth="1.8" />
            <rect x="144" y="64" width="26" height="22" rx="3" fill="#23232A" stroke="#D4D4D8" strokeWidth="1.8" />
            <ellipse cx="64" cy="40" rx="26" ry="5" transform="rotate(-10 64 40)" fill="#A1A1AA" fillOpacity="0.25" stroke="#E4E4E7" strokeWidth="1.8" />
            <ellipse cx="176" cy="40" rx="28" ry="5" transform="rotate(10 176 40)" fill="#A1A1AA" fillOpacity="0.25" stroke="#E4E4E7" strokeWidth="1.8" />
            <line x1="64" y1="44" x2="64" y2="122" stroke="#71717A" strokeWidth="2" />
            <line x1="176" y1="44" x2="176" y2="122" stroke="#71717A" strokeWidth="2" />
            <line x1="94" y1="24" x2="118" y2="54" stroke="#DC2626" strokeWidth="2.2" />
            <line x1="146" y1="24" x2="122" y2="54" stroke="#DC2626" strokeWidth="2.2" />
          </g>
        )}

        {variant === 'piano' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <rect x="34" y="34" width="172" height="82" rx="4" fill="#18181D" stroke="#D4D4D8" strokeWidth="2" />
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
              <rect
                key={i}
                x={42 + i * 15.6}
                y="42"
                width="14"
                height="66"
                rx="1.5"
                fill="#F4F4F5"
              />
            ))}
            {[0, 1, 3, 4, 5, 7, 8].map((i) => (
              <rect
                key={i}
                x={51 + i * 15.6}
                y="42"
                width="9.5"
                height="40"
                rx="1"
                fill={i === 3 ? '#DC2626' : '#09090B'}
              />
            ))}
          </g>
        )}

        {variant === 'violino' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M120 32c-12 0-20 9-18 20 1 6 7 9 7 14 0 5-13 9-15 21-2 15 11 26 26 26s28-11 26-26c-2-12-15-16-15-21 0-5 6-8 7-14 2-11-6-20-18-20z"
              fill="#2A1D17"
              stroke="#E4E4E7"
              strokeWidth="2"
            />
            <line x1="120" y1="12" x2="120" y2="112" stroke="#D4D4D8" strokeWidth="3.5" />
            <path d="M107 78c3-4 4-8 2-12M133 78c-3-4-4-8-2-12" stroke="#DC2626" strokeWidth="2" />
            <rect x="112" y="84" width="16" height="3" fill="#F4F4F5" />
            <line x1="56" y1="96" x2="188" y2="54" stroke="#DC2626" strokeWidth="2" />
          </g>
        )}

        {variant === 'violoncelo' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M120 26c-15 0-24 12-22 26 2 8 9 11 9 17 0 6-16 11-19 26-3 18 13 31 32 31s35-13 32-31c-3-15-19-20-19-26 0-6 7-9 9-17 2-14-7-26-22-26z"
              fill="#261B16"
              stroke="#E4E4E7"
              strokeWidth="2.2"
            />
            <line x1="120" y1="10" x2="120" y2="138" stroke="#D4D4D8" strokeWidth="3.5" />
            <line x1="120" y1="126" x2="120" y2="144" stroke="#DC2626" strokeWidth="2.5" />
            <path d="M104 86c3-5 4-9 2-14M136 86c-3-5-4-9-2-14" stroke="#DC2626" strokeWidth="2" />
            <line x1="60" y1="108" x2="182" y2="66" stroke="#A1A1AA" strokeWidth="2" />
          </g>
        )}

        {variant === 'viola' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M120 30c-13 0-22 10-20 22 1 7 8 10 8 15 0 6-14 10-16 23-2 16 12 27 28 27s30-11 28-27c-2-13-16-17-16-23 0-5 7-8 8-15 2-12-7-22-20-22z"
              fill="#251C19"
              stroke="#E4E4E7"
              strokeWidth="2"
            />
            <line x1="120" y1="12" x2="120" y2="116" stroke="#F4F4F5" strokeWidth="3.5" />
            <path d="M106 80c3-4 4-8 2-12M134 80c-3-4-4-8-2-12" stroke="#DC2626" strokeWidth="2" />
            <line x1="58" y1="62" x2="186" y2="96" stroke="#DC2626" strokeWidth="2" />
          </g>
        )}

        {variant === 'teoria' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            {[42, 56, 70, 84, 98].map((y) => (
              <line key={y} x1="30" y1={y} x2="210" y2={y} stroke="#52525B" strokeWidth="1.5" />
            ))}
            <circle cx="72" cy="84" r="8" fill="#F4F4F5" />
            <line x1="79" y1="84" x2="79" y2="42" stroke="#F4F4F5" strokeWidth="2.5" />
            <circle cx="112" cy="70" r="8" fill="#DC2626" />
            <line x1="119" y1="70" x2="119" y2="28" stroke="#DC2626" strokeWidth="2.5" />
            <circle cx="152" cy="56" r="8" fill="#F4F4F5" />
            <line x1="159" y1="56" x2="159" y2="24" stroke="#F4F4F5" strokeWidth="2.5" />
            <path d="M79 42L159 24" stroke="#DC2626" strokeWidth="3.5" />
            <circle cx="186" cy="70" r="7" fill="none" stroke="#A1A1AA" strokeWidth="2" />
          </g>
        )}

        {variant === 'canto' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <rect x="104" y="24" width="32" height="52" rx="16" fill="#23232A" stroke="#F4F4F5" strokeWidth="2" />
            <line x1="106" y1="44" x2="134" y2="44" stroke="#DC2626" strokeWidth="2" />
            <line x1="106" y1="54" x2="134" y2="54" stroke="#71717A" strokeWidth="1.5" />
            <path d="M92 58c0 16 12 28 28 28s28-12 28-28" stroke="#D4D4D8" strokeWidth="2.2" />
            <line x1="120" y1="86" x2="120" y2="122" stroke="#D4D4D8" strokeWidth="2.5" />
            <line x1="96" y1="122" x2="144" y2="122" stroke="#D4D4D8" strokeWidth="2.5" />
            <path d="M62 44c-8 8-8 22 0 30M178 44c8 8 8 22 0 30" stroke="#DC2626" strokeWidth="2" />
            <path d="M48 34c-12 14-12 36 0 50M192 34c12 14 12 36 0 50" stroke="#DC2626" strokeOpacity="0.45" strokeWidth="1.8" />
          </g>
        )}

        {variant === 'musicalizacao' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const h = 68 - i * 6;
              const y = 75 - h / 2;
              return (
                <rect
                  key={i}
                  x={48 + i * 24}
                  y={y}
                  width="18"
                  height={h}
                  rx="3"
                  fill={i % 2 === 0 ? '#DC2626' : '#E4E4E7'}
                  fillOpacity={i % 2 === 0 ? 0.9 : 0.85}
                />
              );
            })}
            <line x1="38" y1="54" x2="198" y2="54" stroke="#71717A" strokeWidth="2" />
            <line x1="38" y1="96" x2="198" y2="96" stroke="#71717A" strokeWidth="2" />
            <circle cx="194" cy="28" r="6" fill="#F4F4F5" />
            <line x1="176" y1="44" x2="190" y2="31" stroke="#F4F4F5" strokeWidth="2.5" />
          </g>
        )}

        {variant === 'bandas' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <rect x="34" y="54" width="38" height="58" rx="3" fill="#18181D" stroke="#D4D4D8" strokeWidth="1.8" />
            <circle cx="53" cy="76" r="9" fill="#09090B" stroke="#71717A" strokeWidth="1.5" />
            <circle cx="53" cy="98" r="9" fill="#09090B" stroke="#71717A" strokeWidth="1.5" />
            <rect x="168" y="54" width="38" height="58" rx="3" fill="#18181D" stroke="#D4D4D8" strokeWidth="1.8" />
            <circle cx="187" cy="76" r="9" fill="#09090B" stroke="#71717A" strokeWidth="1.5" />
            <circle cx="187" cy="98" r="9" fill="#09090B" stroke="#71717A" strokeWidth="1.5" />
            <circle cx="120" cy="84" r="24" fill="#18181D" stroke="#DC2626" strokeWidth="2.2" />
            <line x1="120" y1="32" x2="120" y2="54" stroke="#F4F4F5" strokeWidth="2" />
            <circle cx="120" cy="28" r="5" fill="#DC2626" />
            <path d="M84 42l12 12M156 42l-12 12" stroke="#A1A1AA" strokeWidth="1.6" />
          </g>
        )}
      </svg>
    </div>
  );
}

export function RoomSchematicArtwork({
  variant,
}: {
  variant:
    | 'ensaio'
    | 'cordas-pop'
    | 'baixo'
    | 'teclas'
    | 'bateria'
    | 'canto'
    | 'cordas-classicas'
    | 'auditorio';
}) {
  const artworkMap: Record<typeof variant, InstrumentArtworkId> = {
    ensaio: 'bandas',
    'cordas-pop': 'guitarra',
    baixo: 'baixo',
    teclas: 'piano',
    bateria: 'bateria',
    canto: 'canto',
    'cordas-classicas': 'violino',
    auditorio: 'bandas',
  };

  return (
    <div className="relative w-full h-full bg-[#111115]">
      <InstrumentArtwork variant={artworkMap[variant]} />
      <div className="absolute bottom-3 left-3 text-[11px] font-mono text-zinc-400 tracking-wide">
        Ilustração esquemática do ambiente
      </div>
    </div>
  );
}
