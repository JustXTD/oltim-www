/**
 * Ilustracja: rząd gdańskich kamienic ze szczytami, w liniach "chromu".
 * Czysto dekoracyjna (aria-hidden), rysowana w SVG, bez zewnętrznych plików.
 */
export function Facade({ className = "", accent = true }: { className?: string; accent?: boolean }) {
  const stroke = "url(#chrome)";
  return (
    <svg viewBox="0 0 720 420" className={className} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="chrome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.45" stopColor="#d9dce2" />
          <stop offset="0.55" stopColor="#9aa0aa" />
          <stop offset="1" stopColor="#e9ebef" />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c8102e" stopOpacity="0.55" />
          <stop offset="1" stopColor="#c8102e" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="1" />
        </linearGradient>
      </defs>

      {/* linia bruku */}
      <path d="M0 392 H720" stroke={stroke} strokeWidth="1.5" opacity="0.6" />
      <path d="M0 404 H720" stroke={stroke} strokeWidth="0.75" opacity="0.3" />

      <g stroke={stroke} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        {/* Kamienica 1 – schodkowy szczyt */}
        <path d="M40 392 V150 H60 V130 H80 V110 H100 V90 H130 V110 H150 V130 H170 V150 H190 V392" />
        <path d="M60 170 h110 M60 230 h110 M60 290 h110" opacity="0.5" />
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => (
            <rect key={`a${r}${c}`} x={66 + c * 36} y={180 + r * 60} width="22" height="36" fill={accent ? "url(#glass)" : "none"} />
          )),
        )}
        <rect x="100" y="332" width="30" height="60" />

        {/* Kamienica 2 – wysoka z wolutami */}
        <path d="M210 392 V120 C 230 118, 240 100, 250 70 C 262 44, 282 44, 294 70 C 304 100, 314 118, 334 120 V392" />
        <path d="M272 70 v30 M250 120 h44" opacity="0.6" />
        {[0, 1, 2, 3].map((r) =>
          [0, 1].map((c) => (
            <rect key={`b${r}${c}`} x={236 + c * 44} y={140 + r * 58} width="26" height="40" fill={accent ? "url(#glass)" : "none"} />
          )),
        )}
        <path d="M262 392 V352 a10 10 0 0 1 20 0 V392" />

        {/* Kamienica 3 – kamienica OLTIM, akcent */}
        <path d="M354 392 V100 L 374 86 L 394 72 L 414 60 L 434 72 L 454 86 L 474 100 V392" />
        <path d="M374 100 h100 M374 112 h100" opacity="0.5" />
        <circle cx="414" cy="86" r="7" stroke={accent ? "#c8102e" : undefined} />
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2].map((c) => (
            <rect key={`c${r}${c}`} x={366 + c * 34} y={128 + r * 60} width="22" height="38" fill={accent ? "url(#glass)" : "none"} />
          )),
        )}
        <path d="M398 392 V340 h32 V392" />
        <path d="M354 392 V380 h-10 M474 392 V380 h10" opacity="0.6" />

        {/* Kamienica 4 – barokowy szczyt */}
        <path d="M494 392 V140 C 500 140, 506 128, 508 112 C 512 96, 526 90, 534 102 C 540 92, 556 92, 562 102 C 570 90, 584 96, 588 112 C 590 128, 596 140, 602 140 V392" />
        <path d="M534 102 l14 -22 l14 22" />
        {[0, 1, 2, 3].map((r) =>
          [0, 1].map((c) => (
            <rect key={`d${r}${c}`} x={514 + c * 44} y={160 + r * 56} width="26" height="38" fill={accent ? "url(#glass)" : "none"} />
          )),
        )}
        <rect x="534" y="340" width="28" height="52" />

        {/* Kamienica 5 – niska, schodkowa */}
        <path d="M622 392 V200 H640 V180 H660 V160 H680 V180 H700 V200 H718 V392" />
        {[0, 1, 2].map((r) =>
          [0, 1].map((c) => (
            <rect key={`e${r}${c}`} x={640 + c * 40} y={214 + r * 56} width="24" height="36" fill={accent ? "url(#glass)" : "none"} />
          )),
        )}
      </g>

      {/* łagodne wyciemnienie dołu */}
      <rect x="0" y="330" width="720" height="90" fill="url(#fade)" opacity="0.7" />
    </svg>
  );
}
