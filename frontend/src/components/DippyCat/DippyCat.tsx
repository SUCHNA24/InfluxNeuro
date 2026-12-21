import './DippyCat.css';

export type DippyMood = 'idle' | 'thinking' | 'happy';
export type DippyGlasses = 'plum' | 'aqua' | 'none';

export function DippyCat({
  mood = 'happy',
  glasses = 'plum',
  className = '',
}: {
  mood?: DippyMood;
  glasses?: DippyGlasses;
  className?: string;
}) {
  const frameColor = glasses === 'aqua' ? '#3d9996' : '#5b1e39';

  return (
    <svg
      viewBox="0 0 320 320"
      className={`dippy-cat-svg mood-${mood} ${className}`}
      role="img"
      aria-label="Dippy the animated wellness cat wearing glasses"
    >
      <defs>
        <linearGradient id="dippyFur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38343d" />
          <stop offset="75%" stopColor="#26232b" />
          <stop offset="100%" stopColor="#26232b" stopOpacity="0.16" />
        </linearGradient>
        <linearGradient id="dippyEarInner" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d7b1c2" />
          <stop offset="100%" stopColor="#9f798d" />
        </linearGradient>
      </defs>

      <path
        className="dippy-cat-tail"
        d="M228 248 C275 245, 290 198, 266 178 C252 167, 236 184, 245 201 C254 218, 242 232, 224 234"
        fill="none"
        stroke="#27242c"
        strokeWidth="22"
        strokeLinecap="round"
      />

      <g className="dippy-cat-body">
        <path
          d="M84 306 C76 238, 94 186, 160 186 C226 186, 244 238, 236 306 Z"
          fill="url(#dippyFur)"
        />

        <g className="dippy-cat-paw">
          <path
            d="M96 244 C70 232, 46 206, 48 182 C50 162, 74 162, 86 184 C94 198, 102 214, 112 224"
            fill="#2e2a33"
            stroke="#1f1c24"
            strokeWidth="2"
          />
          <ellipse cx="64" cy="186" rx="7" ry="6" fill="#e5a7b8" />
          <circle cx="57" cy="174" r="3.2" fill="#e5a7b8" />
          <circle cx="66" cy="171" r="3.2" fill="#e5a7b8" />
          <circle cx="74" cy="176" r="3.2" fill="#e5a7b8" />
        </g>

        <ellipse cx="212" cy="252" rx="18" ry="13" fill="#2e2a33" stroke="#1f1c24" strokeWidth="2" />

        <g className="dippy-cat-ear-left">
          <path d="M90 120 L74 58 C72 50, 82 46, 90 52 L126 84 Z" fill="#2d2932" stroke="#1b1820" strokeWidth="2.5" />
          <path d="M93 108 L83 68 L116 88 Z" fill="url(#dippyEarInner)" />
        </g>
        <g className="dippy-cat-ear-right">
          <path d="M230 120 L246 58 C248 50, 238 46, 230 52 L194 84 Z" fill="#2d2932" stroke="#1b1820" strokeWidth="2.5" />
          <path d="M227 108 L237 68 L204 88 Z" fill="url(#dippyEarInner)" />
        </g>

        <ellipse cx="160" cy="142" rx="84" ry="70" fill="#2f2b34" stroke="#1b1820" strokeWidth="2.5" />
        <path d="M76 144 Q64 152 78 160" fill="none" stroke="#1b1820" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M244 144 Q256 152 242 160" fill="none" stroke="#1b1820" strokeWidth="2.5" strokeLinecap="round" />

        <g stroke="#1b1820" strokeWidth="2" strokeLinecap="round">
          <line x1="90" y1="150" x2="48" y2="144" />
          <line x1="90" y1="158" x2="46" y2="162" />
          <line x1="230" y1="150" x2="272" y2="144" />
          <line x1="230" y1="158" x2="274" y2="162" />
        </g>

        <path d="M116 112 Q126 106 136 111" fill="none" stroke="#17141c" strokeWidth="3" strokeLinecap="round" />
        <path d="M184 111 Q194 106 204 112" fill="none" stroke="#17141c" strokeWidth="3" strokeLinecap="round" />

        {mood === 'happy' ? (
          <g fill="none" stroke="#151219" strokeWidth="4" strokeLinecap="round">
            <path d="M110 138 Q126 122 142 138" />
            <path d="M178 138 Q194 122 210 138" />
          </g>
        ) : (
          <g className="dippy-cat-eyes">
            <ellipse cx="126" cy="136" rx="11" ry={mood === 'thinking' ? 13 : 11} fill="#141118" />
            <ellipse cx="194" cy="136" rx="11" ry={mood === 'thinking' ? 13 : 11} fill="#141118" />
            <circle cx="122" cy="132" r="3.5" fill="#ffffff" />
            <circle cx="190" cy="132" r="3.5" fill="#ffffff" />
          </g>
        )}

        <path d="M155 148 Q160 154 165 148 Z" fill="#e595a9" />
        <path
          d="M148 158 Q154 165 160 157 Q166 165 172 158"
          fill="none"
          stroke="#151219"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        <ellipse cx="106" cy="154" rx="11" ry="5" fill="#e58ca8" opacity="0.28" />
        <ellipse cx="214" cy="154" rx="11" ry="5" fill="#e58ca8" opacity="0.28" />

        {glasses !== 'none' && (
          <g fill="rgba(255, 255, 255, 0.06)" stroke={frameColor} strokeWidth="5.5">
            <path d="M88 122 Q125 114 148 126 Q150 158 122 162 Q88 164 88 122 Z" />
            <path d="M232 122 Q195 114 172 126 Q170 158 198 162 Q232 164 232 122 Z" />
            <path d="M149 129 Q160 124 171 129" fill="none" />
            <line x1="88" y1="126" x2="77" y2="122" strokeWidth="4" />
            <line x1="232" y1="126" x2="243" y2="122" strokeWidth="4" />
          </g>
        )}
      </g>
    </svg>
  );
}
