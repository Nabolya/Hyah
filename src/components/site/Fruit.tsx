/** Fruit size comparison that changes and grows with the week:
 *  berry -> lemon -> apple -> avocado -> banana -> cauliflower ->
 *  aubergine -> coconut -> small watermelon. */
function FruitShape({ week }: { week: number }) {
  if (week <= 7)
    return (
      <g>
        <path
          d="M100 62 C96 48 104 38 118 34"
          fill="none"
          stroke="#4d7c4d"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <ellipse cx="124" cy="42" rx="18" ry="9" fill="#6aa84f" transform="rotate(-24 124 42)" />
        {(
          [
            [78, 92],
            [104, 84],
            [126, 98],
            [88, 118],
            [116, 122],
            [100, 140],
          ] as const
        ).map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="24" fill={i % 2 ? "#7b2d8b" : "#9b3fae"} />
            <circle cx={cx - 8} cy={cy - 8} r="6" fill="#fff" opacity="0.35" />
          </g>
        ))}
      </g>
    );
  if (week <= 11)
    return (
      <g>
        <ellipse cx="100" cy="106" rx="58" ry="46" fill="#f6d743" transform="rotate(-24 100 106)" />
        <ellipse
          cx="84"
          cy="88"
          rx="24"
          ry="13"
          fill="#fff3a6"
          opacity="0.8"
          transform="rotate(-24 84 88)"
        />
        <circle cx="52" cy="126" r="10" fill="#e8c832" />
        <circle cx="148" cy="86" r="10" fill="#e8c832" />
        <ellipse cx="126" cy="54" rx="20" ry="10" fill="#6aa84f" transform="rotate(-28 126 54)" />
      </g>
    );
  if (week <= 15)
    return (
      <g>
        <path
          d="M100 70 C88 52 66 50 54 68 C40 88 52 138 76 154 C88 162 96 156 100 154 C104 156 112 162 124 154 C148 138 160 88 146 68 C134 50 112 52 100 70Z"
          fill="#d93b3b"
        />
        <path
          d="M100 68 C100 52 106 42 118 36"
          fill="none"
          stroke="#7a4a2b"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <ellipse cx="130" cy="50" rx="20" ry="10" fill="#5da24a" transform="rotate(-24 130 50)" />
        <ellipse
          cx="76"
          cy="92"
          rx="13"
          ry="24"
          fill="#fff"
          opacity="0.28"
          transform="rotate(-14 76 92)"
        />
      </g>
    );
  if (week <= 19)
    return (
      <g>
        <path
          d="M100 42 C124 42 136 72 142 102 C148 136 130 164 100 164 C70 164 52 136 58 102 C64 72 76 42 100 42Z"
          fill="#3f7a3a"
        />
        <path
          d="M100 54 C118 54 128 78 132 104 C136 132 122 152 100 152 C78 152 64 132 68 104 C72 78 82 54 100 54Z"
          fill="#b9d977"
        />
        <circle cx="100" cy="122" r="22" fill="#8a5a33" />
        <circle cx="92" cy="114" r="6" fill="#c49a6c" />
      </g>
    );
  if (week <= 23)
    return (
      <g>
        <path
          d="M56 52 C58 112 96 152 156 154 C142 168 92 166 66 132 C46 106 42 74 56 52Z"
          fill="#f6d743"
        />
        <path
          d="M62 62 C68 108 100 140 146 146"
          fill="none"
          stroke="#e0b92e"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path d="M56 52 L70 38 L82 50 L66 64Z" fill="#7a9a3d" />
        <ellipse
          cx="82"
          cy="96"
          rx="8"
          ry="22"
          fill="#fff3a6"
          opacity="0.7"
          transform="rotate(28 82 96)"
        />
      </g>
    );
  if (week <= 27)
    return (
      <g>
        <path
          d="M62 142 C44 128 48 104 64 96 C58 76 76 60 92 66 C100 50 124 50 132 66 C150 62 162 82 152 98 C166 110 158 134 140 140 C132 156 108 158 98 146 C86 158 68 154 62 142Z"
          fill="#f3ead8"
        />
        {(
          [
            [84, 92],
            [112, 84],
            [134, 104],
            [96, 120],
            [124, 128],
          ] as const
        ).map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="17" fill="#fffaf0" stroke="#ddd0b8" strokeWidth="2" />
        ))}
        <path
          d="M58 148 C76 132 88 150 100 160 C112 150 128 132 146 148 C138 166 118 172 100 166 C82 172 64 164 58 148Z"
          fill="#6aa84f"
        />
      </g>
    );
  if (week <= 31)
    return (
      <g>
        <path
          d="M118 62 C146 78 150 118 128 146 C104 176 62 172 50 142 C40 116 62 92 88 78 C100 70 108 56 118 62Z"
          fill="#6d2e7a"
        />
        <ellipse
          cx="84"
          cy="116"
          rx="14"
          ry="28"
          fill="#a86bb5"
          opacity="0.55"
          transform="rotate(28 84 116)"
        />
        <path
          d="M104 66 C112 48 132 42 146 52 C140 68 124 76 110 76 C122 84 118 96 104 94 C92 92 88 76 104 66Z"
          fill="#5da24a"
        />
        <path
          d="M126 52 C132 40 142 34 152 36"
          fill="none"
          stroke="#4d7c4d"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </g>
    );
  if (week <= 35)
    return (
      <g>
        <circle cx="100" cy="106" r="58" fill="#7a5230" />
        <path
          d="M56 82 C76 58 124 58 144 82"
          fill="none"
          stroke="#96683d"
          strokeWidth="8"
          strokeLinecap="round"
        />
        {(
          [
            [84, 88],
            [104, 82],
            [122, 92],
          ] as const
        ).map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="7" fill="#4a2f1c" />
        ))}
        <ellipse
          cx="78"
          cy="124"
          rx="16"
          ry="26"
          fill="#a67c52"
          opacity="0.6"
          transform="rotate(-18 78 124)"
        />
      </g>
    );
  return (
    <g>
      <ellipse cx="100" cy="106" rx="64" ry="52" fill="#2f8f4e" />
      {[72, 92, 112, 132].map((x, i) => (
        <path
          key={i}
          d={`M${x} 58 C${x - 10} 88 ${x - 10} 124 ${x} 154`}
          fill="none"
          stroke="#1f6b38"
          strokeWidth="9"
          strokeLinecap="round"
        />
      ))}
      <ellipse
        cx="78"
        cy="84"
        rx="20"
        ry="11"
        fill="#fff"
        opacity="0.25"
        transform="rotate(-24 78 84)"
      />
      <path
        d="M100 54 C104 42 114 36 126 38"
        fill="none"
        stroke="#4d7c4d"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </g>
  );
}

export function FruitView({ week }: { week: number }) {
  const growth = (week - 4) / 36;
  const scale = 0.55 + growth * 0.5;
  return (
    <svg viewBox="0 0 200 200" className="absolute inset-0 size-full" aria-hidden>
      <defs>
        <radialGradient id="fruit-disc" cx="0.5" cy="0.42" r="0.72">
          <stop offset="0" stopColor="#fffaf7" />
          <stop offset="0.65" stopColor="#ffe9e2" />
          <stop offset="1" stopColor="#ffd9cf" />
        </radialGradient>
        <clipPath id="fruit-clip">
          <circle cx="100" cy="100" r="75" />
        </clipPath>
      </defs>
      <circle cx="100" cy="100" r="75" fill="url(#fruit-disc)" />
      <g clipPath="url(#fruit-clip)">
        {[58, 74].map((r) => (
          <circle
            key={r}
            cx="100"
            cy="100"
            r={r}
            fill="none"
            stroke="#c97a6d"
            strokeWidth="0.7"
            opacity="0.14"
          />
        ))}
        <g
          style={{
            transform: `translate(100px,102px) scale(${scale}) translate(-100px,-102px)`,
            transition: "transform 300ms ease",
          }}
        >
          <FruitShape week={week} />
        </g>
      </g>
    </svg>
  );
}
