import { building } from "@/content/site";

/**
 * Schemat poglądowy okolicy Targu Drzewnego (nie w skali) w konwencji planszy:
 * czerń, hairline'y, etykiety kapitalikami, pinezka w kolorze marki.
 */
export function MapSketch({ className = "" }: { className?: string }) {
  const line = "rgba(255,255,255,0.5)";
  const faint = "rgba(255,255,255,0.14)";
  const text = "rgba(255,255,255,0.6)";
  const font = "var(--font-jost), sans-serif";
  return (
    <svg viewBox="0 0 640 440" role="img" aria-label={`Schemat położenia kamienicy: ${building.addressLine}`} className={className} fill="none">
      <rect width="640" height="440" fill="#000" />
      {/* siatka */}
      <g stroke={faint} strokeWidth="0.5">
        {Array.from({ length: 15 }, (_, i) => <line key={`v${i}`} x1={40 * (i + 1)} y1="0" x2={40 * (i + 1)} y2="440" />)}
        {Array.from({ length: 10 }, (_, i) => <line key={`h${i}`} x1="0" y1={40 * (i + 1)} x2="640" y2={40 * (i + 1)} />)}
      </g>

      {/* Motława */}
      <path d="M560 0 C 575 120, 585 260, 560 440" stroke="rgba(255,255,255,0.22)" strokeWidth="14" strokeLinecap="round" />
      <text x="602" y="232" fill={text} fontSize="9" fontFamily={font} letterSpacing="2" transform="rotate(84 602 232)">MOTŁAWA</text>

      {/* ulice */}
      <g stroke={line} strokeWidth="1">
        <path d="M141 0 L 181 180 L 196 440 M159 0 L 199 180 L 214 440" />
        <path d="M203 181 L 418 111 L 558 86 M209 199 L 422 129 L 562 104" />
        <path d="M206 199 L 221 100 L 226 0 M224 201 L 239 100 L 244 0" />
        <path d="M215 241 L 560 226 M215 259 L 560 244" />
        <path d="M205 291 L 560 291 M205 309 L 560 309" />
        <path d="M380 129 L 395 291" stroke={faint} />
      </g>

      {/* place */}
      <rect x="196" y="186" width="62" height="40" stroke={line} />
      <rect x="198" y="232" width="56" height="42" stroke={line} />

      {/* etykiety ulic */}
      <g fill={text} fontSize="8.5" fontFamily={font} letterSpacing="1.8">
        <text x="120" y="110" transform="rotate(78 120 110)">WAŁY JAGIELLOŃSKIE</text>
        <text x="300" y="138" transform="rotate(-17 300 138)">PODWALE STAROMIEJSKIE</text>
        <text x="238" y="80" transform="rotate(-85 238 80)">GARNCARSKA</text>
        <text x="330" y="272">UL. DŁUGA</text>
        <text x="470" y="272">DŁUGI TARG</text>
        <text x="330" y="326">OGARNA</text>
        <text x="204" y="262" fontSize="7">TARG WĘGLOWY</text>
      </g>

      {/* punkty orientacyjne */}
      <g fontFamily={font} fontSize="8.5" letterSpacing="1.8" fill={text}>
        <circle cx="150" cy="30" r="3.5" stroke={line} />
        <text x="162" y="33">DWORZEC GDAŃSK GŁÓWNY</text>
        <rect x="252" y="244" width="8" height="12" stroke={line} />
        <text x="266" y="238">ZŁOTA BRAMA</text>
        <rect x="420" y="190" width="14" height="22" stroke={line} />
        <text x="440" y="206">BAZYLIKA MARIACKA</text>
        <circle cx="520" cy="236" r="3" stroke={line} />
        <text x="498" y="222">NEPTUN</text>
        <rect x="150" y="300" width="22" height="16" stroke={line} />
        <text x="106" y="334">TEATR WYBRZEŻE</text>
      </g>

      {/* pinezka */}
      <g transform="translate(227 206)">
        <circle cx="0" cy="0" r="22" fill="#c8102e" opacity="0.18" />
        <circle cx="0" cy="0" r="5" fill="#c8102e" />
        <circle cx="0" cy="0" r="9" stroke="#c8102e" />
      </g>
      <g fontFamily={font}>
        <line x1="236" y1="200" x2="262" y2="176" stroke={line} />
        <line x1="262" y1="176" x2="430" y2="176" stroke={line} />
        <text x="266" y="170" fill="#fff" fontSize="10" letterSpacing="2">TARG DRZEWNY 12/14</text>
        <text x="266" y="190" fill={text} fontSize="8" letterSpacing="1.5">KAMIENICA OLTIM · 80-886 GDAŃSK</text>
      </g>

      <text x="14" y="426" fill={text} fontSize="7.5" fontFamily={font} letterSpacing="1.5">RYS. 03 · SCHEMAT POGLĄDOWY, NIE W SKALI · N ↑</text>
    </svg>
  );
}
