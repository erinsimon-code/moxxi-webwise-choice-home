// Inline illustration: trial-size home items (coffee bag, spray bottle, mini detergent jug, small jar, candle)
// in yellow / butter / ink / white tones.
export default function HeroArt() {
  return (
    <svg
      viewBox="0 0 480 400"
      role="img"
      aria-label="Illustration of trial-size home items: a small coffee bag, a spray bottle, a mini detergent jug, a small jar and a candle"
      className="w-full h-auto"
    >
      <rect x="20" y="20" width="440" height="360" rx="36" fill="#FFFDF5" />
      <circle cx="384" cy="96" r="58" fill="#FEF9C3" />
      <circle cx="100" cy="92" r="34" fill="#FEF9C3" />
      <ellipse cx="240" cy="338" rx="200" ry="14" fill="#FEF9C3" />

      {/* Small coffee bag */}
      <rect x="40" y="160" width="80" height="166" rx="8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
      <rect x="40" y="146" width="80" height="24" rx="6" fill="#FACC15" stroke="#0F172A" strokeWidth="3" />
      <rect x="52" y="212" width="56" height="66" rx="8" fill="#FEF9C3" />
      <ellipse cx="80" cy="245" rx="13" ry="18" fill="#0F172A" />
      <path d="M75 229q11 16 0 32" fill="none" stroke="#FEF9C3" strokeWidth="2.5" strokeLinecap="round" />

      {/* Spray bottle */}
      <rect x="140" y="216" width="52" height="110" rx="12" fill="#FEF9C3" stroke="#0F172A" strokeWidth="3" />
      <rect x="156" y="196" width="20" height="22" fill="#FACC15" stroke="#0F172A" strokeWidth="3" />
      <rect x="150" y="170" width="40" height="28" rx="6" fill="#0F172A" />
      <rect x="134" y="176" width="18" height="8" rx="3" fill="#0F172A" />
      <rect x="148" y="252" width="36" height="42" rx="7" fill="#FFFFFF" />
      <circle cx="166" cy="273" r="8" fill="#FACC15" />

      {/* Mini detergent jug */}
      <rect x="214" y="224" width="80" height="102" rx="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
      <path d="M278 224V210a10 10 0 0 0-10-10H250" fill="none" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
      <rect x="222" y="206" width="28" height="20" rx="5" fill="#FACC15" stroke="#0F172A" strokeWidth="3" />
      <rect x="226" y="250" width="56" height="50" rx="8" fill="#FACC15" />
      <path d="M254 258c0 0-9 11-9 18a9 9 0 0 0 18 0c0-7-9-18-9-18Z" fill="#0F172A" />

      {/* Small jar */}
      <rect x="316" y="272" width="52" height="54" rx="10" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
      <rect x="312" y="252" width="60" height="24" rx="8" fill="#FACC15" stroke="#0F172A" strokeWidth="3" />
      <rect x="326" y="288" width="32" height="24" rx="6" fill="#FEF9C3" />
      <circle cx="342" cy="300" r="5" fill="#0F172A" />

      {/* Candle */}
      <rect x="390" y="266" width="56" height="60" rx="10" fill="#FEF9C3" stroke="#0F172A" strokeWidth="3" />
      <path d="M418 244v22" fill="none" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
      <path d="M418 214c-9 11-9 22 0 30 9-8 9-19 0-30Z" fill="#FACC15" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="402" y="288" width="32" height="24" rx="5" fill="#FFFFFF" />

      {/* Sparkles */}
      <path d="M320 70l5 12 12 5-12 5-5 12-5-12-12-5 12-5Z" fill="#FACC15" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
      <path d="M52 86l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#FACC15" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}
