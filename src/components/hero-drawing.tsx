export function HeroDrawing() {
  return (
    <svg
      className="h-full w-full"
      viewBox="0 0 640 420"
      fill="none"
      aria-hidden
    >
      <text
        x="24"
        y="28"
        fill="rgba(220,232,235,0.4)"
        fontSize="10"
        fontFamily="ui-monospace, monospace"
        letterSpacing="0.16em"
      >
        PORE PRESSURE · kPa  vs  TIME
      </text>
      <text
        x="616"
        y="28"
        textAnchor="end"
        fill="rgba(79,208,201,0.85)"
        fontSize="10"
        fontFamily="ui-monospace, monospace"
        letterSpacing="0.12em"
      >
        3 CH ONLINE
      </text>

      <line
        x1="48"
        y1="56"
        x2="48"
        y2="340"
        stroke="rgba(220,232,235,0.16)"
      />
      <line
        x1="48"
        y1="340"
        x2="600"
        y2="340"
        stroke="rgba(220,232,235,0.22)"
      />

      {[100, 180, 260].map((y) => (
        <line
          key={y}
          x1="48"
          y1={y}
          x2="600"
          y2={y}
          stroke="rgba(220,232,235,0.06)"
        />
      ))}

      {["T0", "T1", "T2", "T3", "T4"].map((label, i) => {
        const x = 48 + i * 138;
        return (
          <g key={label}>
            <line
              x1={x}
              y1="340"
              x2={x}
              y2="346"
              stroke="rgba(220,232,235,0.28)"
            />
            <text
              x={x}
              y="362"
              textAnchor="middle"
              fill="rgba(220,232,235,0.32)"
              fontSize="9"
              fontFamily="ui-monospace, monospace"
            >
              {label}
            </text>
          </g>
        );
      })}

      <path
        d="M48 210 C120 200 180 230 250 188 C320 150 380 240 450 200 C520 168 560 220 600 196"
        stroke="rgba(220,232,235,0.18)"
        strokeWidth="1.2"
      />
      <path
        className="plot-draw"
        d="M48 240 C110 228 170 260 240 214 C310 172 370 268 440 224 C510 188 560 250 600 218"
        stroke="#4fd0c9"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M48 280 C130 270 190 300 270 262 C340 230 400 290 480 258 C540 238 570 270 600 252"
        stroke="rgba(79,208,201,0.35)"
        strokeWidth="1.2"
      />

      {[
        [48, 240],
        [240, 214],
        [440, 224],
        [600, 218],
      ].map(([cx, cy], i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r={i === 3 ? 3.5 : 2.2}
          fill={i === 3 ? "#4fd0c9" : "rgba(220,232,235,0.5)"}
        />
      ))}

      <text
        x="56"
        y="80"
        fill="rgba(79,208,201,0.7)"
        fontSize="9"
        fontFamily="ui-monospace, monospace"
      >
        PZ-04
      </text>
      <text
        x="56"
        y="268"
        fill="rgba(220,232,235,0.35)"
        fontSize="9"
        fontFamily="ui-monospace, monospace"
      >
        PZ-11
      </text>
      <text
        x="48"
        y="392"
        fill="rgba(220,232,235,0.28)"
        fontSize="9"
        fontFamily="ui-monospace, monospace"
        letterSpacing="0.14em"
      >
        ILLUSTRATIVE HYDROGRAPH · NOT PROJECT DATA
      </text>
      <text
        x="600"
        y="392"
        textAnchor="end"
        fill="rgba(79,208,201,0.55)"
        fontSize="9"
        fontFamily="ui-monospace, monospace"
        letterSpacing="0.14em"
      >
        ALARM 185 kPa
      </text>
    </svg>
  );
}
