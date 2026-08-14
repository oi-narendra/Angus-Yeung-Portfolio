export function MetroDrawing() {
  return (
    <svg viewBox="0 0 420 220" fill="none" className="h-full w-full" aria-hidden>
      <text
        x="8"
        y="16"
        fill="currentColor"
        opacity="0.45"
        fontSize="9"
        fontFamily="ui-monospace, monospace"
        letterSpacing="0.14em"
      >
        WTP · CHANNEL MAP
      </text>
      {[40, 88, 136, 184].map((y, i) => (
        <g key={y}>
          <text
            x="8"
            y={y + 4}
            fill="currentColor"
            opacity="0.4"
            fontSize="8"
            fontFamily="ui-monospace, monospace"
          >
            {["PZ", "INC", "SG", "ATS"][i]}
          </text>
          <line
            x1="48"
            y1={y}
            x2="400"
            y2={y}
            stroke="currentColor"
            strokeOpacity="0.15"
          />
          <path
            d={
              [
                "M48 40 C120 28 180 52 250 34 C310 20 360 48 400 36",
                "M48 88 C110 100 190 70 260 92 C320 108 360 80 400 90",
                "M48 136 C140 124 200 148 280 132 C340 122 370 140 400 134",
                "M48 184 C100 176 170 196 240 180 C310 166 360 188 400 178",
              ][i]
            }
            stroke="currentColor"
            strokeOpacity={i === 0 ? 0.9 : 0.45}
            strokeWidth="1.3"
          />
        </g>
      ))}
    </svg>
  );
}

export function AirportDrawing() {
  return (
    <svg viewBox="0 0 420 220" fill="none" className="h-full w-full" aria-hidden>
      <text
        x="8"
        y="16"
        fill="currentColor"
        opacity="0.45"
        fontSize="9"
        fontFamily="ui-monospace, monospace"
        letterSpacing="0.14em"
      >
        WSA · ARRAY GRID
      </text>
      <rect
        x="40"
        y="40"
        width="340"
        height="140"
        stroke="currentColor"
        strokeOpacity="0.25"
      />
      {[0, 1, 2, 3, 4].map((col) =>
        [0, 1, 2].map((row) => {
          const x = 70 + col * 70;
          const y = 70 + row * 40;
          return (
            <g key={`${col}-${row}`}>
              <circle cx={x} cy={y} r="3.2" fill="currentColor" />
              <line
                x1={x}
                y1={y}
                x2={x + 28}
                y2={y}
                stroke="currentColor"
                strokeOpacity="0.2"
              />
            </g>
          );
        }),
      )}
      <text
        x="8"
        y="208"
        fill="currentColor"
        opacity="0.35"
        fontSize="8"
        fontFamily="ui-monospace, monospace"
        letterSpacing="0.12em"
      >
        IN-GROUND · STRUCTURAL · QC
      </text>
    </svg>
  );
}
