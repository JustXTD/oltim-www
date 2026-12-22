/**
 * Rysunek poglądowy elewacji frontowej gdańskiej kamienicy ze szczytem,
 * w konwencji architektonicznej planszy: hairline'y, linie wymiarowe, opisy.
 * Dekoracyjny (aria-hidden). Zastąp fotografią, gdy będzie dostępna.
 */
export function Elevation({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const line = tone === "dark" ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.6)";
  const faint = tone === "dark" ? "rgba(255,255,255,0.18)" : "rgba(0,0,0,0.18)";
  const text = tone === "dark" ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.55)";
  const accent = "#c8102e";
  const win = (x: number, y: number, w = 26, h = 44) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={w} height={h} />
      <line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} />
      <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} />
    </g>
  );
  const rows = [150, 222, 294, 366];
  const cols = [116, 164, 212, 260];

  return (
    <svg viewBox="0 0 400 560" className={className} aria-hidden="true" fill="none" stroke={line} strokeWidth="1">
      {/* siatka wymiarowa */}
      <g stroke={faint} strokeDasharray="2 4">
        <line x1="40" y1="20" x2="40" y2="540" />
        <line x1="360" y1="20" x2="360" y2="540" />
        <line x1="20" y1="480" x2="380" y2="480" />
      </g>

      {/* bryła: ściany, gzymsy */}
      <path d="M80 480 V140 M320 480 V140" />
      <path d="M72 140 H328" />
      <path d="M76 132 H324" strokeWidth="1.5" />
      <path d="M72 410 H328 M72 404 H328" />
      <path d="M72 480 H328" strokeWidth="1.5" />

      {/* szczyt: wolutowo-schodkowy */}
      <path d="M80 140 C 96 136, 104 120, 108 104 L 118 104 L 118 88 L 134 88 L 134 72 C 150 68, 160 56, 170 40 C 180 28, 188 24, 200 22 C 212 24, 220 28, 230 40 C 240 56, 250 68, 266 72 L 266 88 L 282 88 L 282 104 L 292 104 C 296 120, 304 136, 320 140" />
      <path d="M108 104 H118 M282 104 H292" strokeWidth="1.5" />
      <path d="M134 72 H266" stroke={faint} />
      <circle cx="200" cy="60" r="10" />
      <circle cx="200" cy="60" r="3" stroke={accent} />
      <path d="M200 22 V8" />
      <path d="M194 10 L 200 4 L 206 10" strokeWidth="1.2" />

      {/* okno szczytowe */}
      <rect x="186" y="84" width="28" height="40" />
      <path d="M186 104 H214 M200 84 V124" />

      {/* okna kondygnacji */}
      <g>{rows.flatMap((y) => cols.map((x) => win(x, y)))}</g>

      {/* parter: portal i witryny */}
      <path d="M176 480 V428 A 24 24 0 0 1 224 428 V480" strokeWidth="1.5" />
      <path d="M200 480 V432" stroke={faint} />
      <rect x="104" y="424" width="52" height="56" />
      <rect x="244" y="424" width="52" height="56" />
      <path d="M104 452 H156 M244 452 H296" stroke={faint} />

      {/* przedproże */}
      <path d="M160 480 V492 H240 V480" />
      <path d="M150 492 H250" strokeWidth="1.5" />

      {/* linie wymiarowe */}
      <g stroke={faint}>
        <path d="M40 140 H72 M40 480 H72" />
        <path d="M360 22 H200" />
      </g>
      <g stroke={line}>
        <path d="M48 140 V480" />
        <path d="M44 140 H52 M44 480 H52" />
        <path d="M352 22 V480" />
        <path d="M348 22 H356 M348 480 H356" />
      </g>

      {/* opisy */}
      <g fill={text} stroke="none" fontFamily="var(--font-jost), sans-serif" fontSize="8.5" letterSpacing="1.8">
        <text x="12" y="314" transform="rotate(-90 12 314)" textAnchor="middle">POZIOM ULICY — GZYMS</text>
        <text x="388" y="250" transform="rotate(90 388 250)" textAnchor="middle">WYSOKOŚĆ KALENICY</text>
        <text x="200" y="520" textAnchor="middle">ELEWACJA FRONTOWA · TARG DRZEWNY 12/14 · RYSUNEK POGLĄDOWY</text>
        <text x="200" y="536" textAnchor="middle" fill={faint}>GDAŃSK · GŁÓWNE MIASTO · SKALA SCHEMATYCZNA</text>
      </g>
    </svg>
  );
}
