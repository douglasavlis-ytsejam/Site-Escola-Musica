import {SCHOOL_CONFIG} from '../data/schoolConfig';

interface BrandMarkProps {
  className?: string;
  size?: 'header' | 'drawer' | 'footer';
}

export function BrandMark({className = '', size = 'header'}: BrandMarkProps) {
  if (size === 'footer') {
    return (
      <div className={`inline-flex items-center ${className}`}>
        <img
          src={SCHOOL_CONFIG.logoUrl}
          alt="Logo oficial da Escola de Música YTSEJAM"
          width={1024}
          height={1536}
          referrerPolicy="no-referrer"
          className="h-36 sm:h-44 w-auto object-contain select-none rounded-md bg-black"
        />
      </div>
    );
  }

  if (size === 'drawer') {
    return (
      <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
        <img
          src={SCHOOL_CONFIG.logoUrl}
          alt="Logo oficial da Escola de Música YTSEJAM"
          width={1024}
          height={1536}
          referrerPolicy="no-referrer"
          className="h-16 w-auto object-contain shrink-0 select-none rounded bg-black"
        />
        <span className="font-display text-2xl font-extrabold tracking-wider text-white uppercase leading-none">
          YTSEJAM
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <img
        src={SCHOOL_CONFIG.logoUrl}
        alt="Logo oficial da Escola de Música YTSEJAM"
        width={1024}
        height={1536}
        referrerPolicy="no-referrer"
        className="h-12 sm:h-14 md:h-16 w-auto object-contain shrink-0 select-none rounded bg-black"
      />
      <span className="font-display text-xl sm:text-2xl font-extrabold tracking-wider text-white uppercase leading-none">
        YTSEJAM
      </span>
    </span>
  );
}
