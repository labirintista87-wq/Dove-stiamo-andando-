import React, { useState } from 'react';
import { Compass, Cpu, Globe2, Leaf, Microscope, Sparkles } from 'lucide-react';
import { ThemeCategory } from '../data/content';

interface ArticleMediaProps {
  src?: string;
  alt: string;
  title: string;
  theme: ThemeCategory;
  plateVariant?: 'edge-ai' | 'battery-salt';
  className?: string;
}

const ThemeIcon: React.FC<{ theme: ThemeCategory; className?: string }> = ({
  theme,
  className = 'w-6 h-6',
}) => {
  switch (theme) {
    case 'Spazio e universo':
      return <Globe2 className={className} aria-hidden="true" />;
    case 'Natura ed evoluzione':
      return <Leaf className={className} aria-hidden="true" />;
    case 'AI e robotica':
      return <Cpu className={className} aria-hidden="true" />;
    case 'Scienza e scoperte':
      return <Microscope className={className} aria-hidden="true" />;
    case 'Tecnologia e innovazione':
      return <Sparkles className={className} aria-hidden="true" />;
    default:
      return <Compass className={className} aria-hidden="true" />;
  }
};

export const EdgeAiEditorialPlate: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  return (
    <div
      className={`relative w-full h-full bg-[#F1EFE5] border border-[#D4D0C0] overflow-hidden flex items-center justify-center p-6 ${className}`}
      role="img"
      aria-label="Diagramma editoriale: elaborazione locale su nodo di campo contro trasmissione continua"
    >
      <svg
        viewBox="0 0 480 320"
        className="w-full h-full max-h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle technical grid */}
        <path
          d="M40 60H440M40 160H440M40 260H440M120 30V290M240 30V290M360 30V290"
          stroke="#DDD9C8"
          strokeWidth="1"
          strokeDasharray="3 4"
        />

        {/* Local sensor node (left) */}
        <circle
          cx="132"
          cy="160"
          r="58"
          fill="#F7F6F0"
          stroke="#1D4936"
          strokeWidth="1.5"
        />
        <circle
          cx="132"
          cy="160"
          r="42"
          stroke="#527B62"
          strokeWidth="1"
          strokeDasharray="4 3"
        />
        <circle cx="132" cy="160" r="10" fill="#1D4936" />

        {/* Acoustic / environmental wave arcs entering local node */}
        <path
          d="M52 132C64 146 64 174 52 188"
          stroke="#527B62"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M36 118C54 140 54 180 36 202"
          stroke="#527B62"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeOpacity="0.6"
        />

        {/* Sparse filtered transmission line */}
        <path
          d="M190 160H318"
          stroke="#1D4936"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
        <polygon points="318,155 328,160 318,165" fill="#1D4936" />

        {/* Small event packet */}
        <rect
          x="232"
          y="148"
          width="48"
          height="24"
          rx="4"
          fill="#F7F6F0"
          stroke="#527B62"
          strokeWidth="1.2"
        />
        <circle cx="244" cy="160" r="2.5" fill="#C1A16B" />
        <line
          x1="252"
          y1="160"
          x2="270"
          y2="160"
          stroke="#1D4936"
          strokeWidth="1.5"
        />

        {/* Remote archive / log node (right) */}
        <rect
          x="336"
          y="112"
          width="96"
          height="96"
          rx="8"
          fill="#F7F6F0"
          stroke="#42594C"
          strokeWidth="1.2"
        />
        <line
          x1="354"
          y1="142"
          x2="414"
          y2="142"
          stroke="#C7C4B4"
          strokeWidth="1.5"
        />
        <line
          x1="354"
          y1="160"
          x2="404"
          y2="160"
          stroke="#1D4936"
          strokeWidth="2"
        />
        <line
          x1="354"
          y1="178"
          x2="394"
          y2="178"
          stroke="#C7C4B4"
          strokeWidth="1.5"
        />

        {/* Clean editorial typography inside SVG */}
        <text
          x="132"
          y="244"
          textAnchor="middle"
          fill="#091A14"
          fontSize="11"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="600"
        >
          Elaborazione locale (mW)
        </text>
        <text
          x="256"
          y="134"
          textAnchor="middle"
          fill="#1D4936"
          fontSize="10"
          fontFamily="JetBrains Mono, monospace"
        >
          solo eventi utili
        </text>
        <text
          x="384"
          y="234"
          textAnchor="middle"
          fill="#42594C"
          fontSize="11"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="500"
        >
          Registro essenziale
        </text>
      </svg>
    </div>
  );
};

export const BatterySaltEditorialPlate: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  return (
    <div
      className={`relative w-full h-full bg-[#F1EFE5] border border-[#D4D0C0] overflow-hidden flex items-center justify-center p-6 ${className}`}
      role="img"
      aria-label="Diagramma editoriale: scambio di ioni di sodio tra catodo stratificato ed elettrodo in carbonio"
    >
      <svg
        viewBox="0 0 480 320"
        className="w-full h-full max-h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M40 70H440M40 160H440M40 250H440M140 30V290M240 30V290M340 30V290"
          stroke="#DDD9C8"
          strokeWidth="1"
          strokeDasharray="3 4"
        />

        {/* Left electrode (Carbon layers) */}
        <rect
          x="74"
          y="78"
          width="74"
          height="164"
          rx="6"
          fill="#F7F6F0"
          stroke="#091A14"
          strokeWidth="1.4"
        />
        <line x1="90" y1="108" x2="132" y2="108" stroke="#42594C" strokeWidth="1.5" />
        <line x1="90" y1="134" x2="132" y2="134" stroke="#42594C" strokeWidth="1.5" />
        <line x1="90" y1="160" x2="132" y2="160" stroke="#42594C" strokeWidth="1.5" />
        <line x1="90" y1="186" x2="132" y2="186" stroke="#42594C" strokeWidth="1.5" />
        <line x1="90" y1="212" x2="132" y2="212" stroke="#42594C" strokeWidth="1.5" />

        {/* Separator membrane */}
        <line
          x1="240"
          y1="66"
          x2="240"
          y2="254"
          stroke="#C1A16B"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />

        {/* Ion migration circles */}
        <circle cx="186" cy="126" r="11" fill="#F0E9D8" stroke="#C1A16B" strokeWidth="1.4" />
        <circle cx="294" cy="160" r="11" fill="#E0EAE2" stroke="#527B62" strokeWidth="1.4" />
        <circle cx="196" cy="196" r="11" fill="#F0E9D8" stroke="#C1A16B" strokeWidth="1.4" />

        <path d="M202 126H276" stroke="#C1A16B" strokeWidth="1.3" />
        <polygon points="274,122 282,126 274,130" fill="#C1A16B" />

        <path d="M212 196H284" stroke="#527B62" strokeWidth="1.3" />
        <polygon points="282,192 290,196 282,200" fill="#527B62" />

        {/* Right electrode (Layered mineral structure) */}
        <rect
          x="332"
          y="78"
          width="74"
          height="164"
          rx="6"
          fill="#F7F6F0"
          stroke="#1D4936"
          strokeWidth="1.4"
        />
        <rect x="348" y="102" width="42" height="18" rx="3" fill="#F0E9D8" stroke="#C1A16B" strokeWidth="1" />
        <rect x="348" y="151" width="42" height="18" rx="3" fill="#E0EAE2" stroke="#527B62" strokeWidth="1" />
        <rect x="348" y="200" width="42" height="18" rx="3" fill="#F0E9D8" stroke="#C1A16B" strokeWidth="1" />

        <text
          x="111"
          y="268"
          textAnchor="middle"
          fill="#091A14"
          fontSize="11"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="600"
        >
          Carbonio poroso
        </text>
        <text
          x="240"
          y="54"
          textAnchor="middle"
          fill="#1D4936"
          fontSize="10"
          fontFamily="JetBrains Mono, monospace"
        >
          flusso ionico Na+
        </text>
        <text
          x="369"
          y="268"
          textAnchor="middle"
          fill="#1D4936"
          fontSize="11"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="600"
        >
          Matrice minerale
        </text>
      </svg>
    </div>
  );
};

export const ArticleMedia: React.FC<ArticleMediaProps> = ({
  src,
  alt,
  title,
  theme,
  plateVariant,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (plateVariant === 'edge-ai') {
    return <EdgeAiEditorialPlate className={className} />;
  }

  if (plateVariant === 'battery-salt') {
    return <BatterySaltEditorialPlate className={className} />;
  }

  if (!src || hasError) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-[#10291F] via-[#091A14] to-[#1D4936] border border-[#1D4936] flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <div className="w-11 h-11 rounded-full bg-[#091A14] border border-[#1D4936] flex items-center justify-center text-[#F1EFE5] mb-3">
          <ThemeIcon theme={theme} className="w-5 h-5" />
        </div>
        <p className="font-serif text-sm text-[#F1EFE5] max-w-xs line-clamp-2">
          {title}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
};
