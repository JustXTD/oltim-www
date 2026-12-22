import { building } from "@/content/site";

/**
 * Schemat poglądowy okolicy Targu Drzewnego (nie jest mapą w skali).
 * Na stronie służy jako uzupełnienie mapy Google; w podglądach, gdzie
 * osadzenie Google Maps jest niemożliwe, zastępuje ją.
 */
export function MapSketch({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 440"
      role="img"
      aria-label={`Schemat położenia kamienicy: ${building.addressLine}`}
      className={className}
    >
      <defs>
        <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke="#e6e7eb" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="640" height="440" fill="#f5f5f7" />
      <rect width="640" height="440" fill="url(#grid)" />

      {/* Motława */}
      <path d="M560 0 C 575 120, 585 260, 560 440" fill="none" stroke="#c9d6e3" strokeWidth="22" strokeLinecap="round" />
      <text x="596" y="230" fill="#7b8da3" fontSize="12" fontStyle="italic" transform="rotate(84 596 230)">Motława</text>

      {/* Ulice – tło */}
      <g stroke="#ffffff" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M150 0 L 190 180 L 205 440" />                     {/* Wały Jagiellońskie / Podwale Grodzkie */}
        <path d="M205 190 L 420 120 L 560 95" />                    {/* Podwale Staromiejskie */}
        <path d="M215 200 L 230 100 L 235 0" />                     {/* Garncarska */}
        <path d="M215 250 L 560 235" />                             {/* Długa → Długi Targ */}
        <path d="M205 300 L 560 300" />                             {/* Ogarna */}
        <path d="M380 120 L 395 300" />                             {/* Kowalska / Tkacka */}
      </g>
      {/* Ulice – krawędź */}
      <g stroke="#d4d6dc" strokeWidth="1.2" fill="none">
        <path d="M141 0 L 181 180 L 196 440 M159 0 L 199 180 L 214 440" />
        <path d="M203 181 L 418 111 L 558 86 M209 199 L 422 129 L 562 104" />
        <path d="M206 199 L 221 100 L 226 0 M224 201 L 239 100 L 244 0" />
        <path d="M215 241 L 560 226 M215 259 L 560 244" />
        <path d="M205 291 L 560 291 M205 309 L 560 309" />
      </g>

      {/* Place */}
      <rect x="196" y="186" width="62" height="40" rx="3" fill="#ffffff" stroke="#d4d6dc" />
      <rect x="198" y="232" width="56" height="42" rx="3" fill="#ffffff" stroke="#d4d6dc" />

      {/* Etykiety ulic */}
      <g fill="#6b7280" fontSize="11" fontFamily="ui-sans-serif, system-ui, sans-serif">
        <text x="120" y="110" transform="rotate(78 120 110)">Wały Jagiellońskie</text>
        <text x="300" y="138" transform="rotate(-17 300 138)">Podwale Staromiejskie</text>
        <text x="238" y="80" transform="rotate(-85 238 80)">Garncarska</text>
        <text x="330" y="270">ul. Długa</text>
        <text x="470" y="270">Długi Targ</text>
        <text x="330" y="325">Ogarna</text>
        <text x="202" y="262" fontSize="9">Targ Węglowy</text>
      </g>

      {/* Punkty orientacyjne */}
      <g fontFamily="ui-sans-serif, system-ui, sans-serif">
        <circle cx="150" cy="30" r="6" fill="#9aa0aa" />
        <text x="162" y="34" fill="#4b5563" fontSize="11">Dworzec Gdańsk Główny</text>

        <rect x="252" y="244" width="8" height="12" fill="#9aa0aa" />
        <text x="266" y="238" fill="#4b5563" fontSize="11">Złota Brama</text>

        <rect x="420" y="190" width="14" height="22" fill="#9aa0aa" />
        <text x="440" y="206" fill="#4b5563" fontSize="11">Bazylika Mariacka</text>

        <circle cx="520" cy="236" r="5" fill="#9aa0aa" />
        <text x="505" y="222" fill="#4b5563" fontSize="11">Neptun</text>

        <rect x="150" y="300" width="22" height="16" fill="#9aa0aa" />
        <text x="90" y="335" fill="#4b5563" fontSize="11">Teatr Wybrzeże</text>
      </g>

      {/* Pinezka – Targ Drzewny 12/14 */}
      <g transform="translate(227 206)">
        <circle cx="0" cy="0" r="26" fill="#c8102e" opacity="0.15" />
        <path
          d="M0 -36 C -14 -36, -22 -26, -22 -14 C -22 0, 0 18, 0 18 C 0 18, 22 0, 22 -14 C 22 -26, 14 -36, 0 -36 Z"
          fill="#c8102e"
          stroke="#ffffff"
          strokeWidth="2"
        />
        <circle cx="0" cy="-15" r="7" fill="#ffffff" />
      </g>
      <g fontFamily="ui-sans-serif, system-ui, sans-serif">
        <rect x="258" y="150" width="196" height="42" rx="3" fill="#000000" />
        <text x="270" y="168" fill="#ffffff" fontSize="12" fontWeight="700">Targ Drzewny 12/14</text>
        <text x="270" y="183" fill="#c4c7cd" fontSize="10">Kamienica OLTIM · 80-886 Gdańsk</text>
      </g>

      <text x="12" y="428" fill="#9aa0aa" fontSize="10" fontFamily="ui-sans-serif, system-ui, sans-serif">
        Schemat poglądowy, nie w skali · N ↑
      </text>
    </svg>
  );
}
