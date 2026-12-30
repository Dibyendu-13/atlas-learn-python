export type Mood = "calm" | "happy" | "puzzled" | "talking" | "thinking";
const GLOW = "#8FF0E0";

/** What Bolt shows on his screen. The middle of the group is the bottom of his head. */
function Face({ mood, look = 0 }: { mood: Mood; look?: number }) {
  const line = { fill: "none", stroke: GLOW, strokeWidth: 9, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <g className={`face ${mood}`}>
      <g className="eyes" style={{ transform: `translateX(${look * 14}px)` }}>
        {[-48, 48].map((x) =>
          mood === "happy" ? (
            <path key={x} d={`M${x - 20} -95L${x} -115L${x + 20} -95`} {...line} />
          ) : (
            <g key={x}>
              <ellipse cx={x} cy={-102} rx={mood === "puzzled" ? 25 : 19} ry={mood === "puzzled" ? 27 : 21} fill={GLOW} />
              <circle cx={x + 6} cy={-109} r={5} fill="#fff" />
            </g>
          ),
        )}
      </g>
      {mood === "talking" ? (
        <g className="voice" fill={GLOW}>
          {[-3, -2, -1, 0, 1, 2, 3].map((i) => (
            <rect key={i} x={i * 11 - 3} y={-64} width={6} height={24} rx={3} />
          ))}
        </g>
      ) : mood === "thinking" ? (
        <g className="dots" fill={GLOW}>
          {[-22, 0, 22].map((x) => (
            <circle key={x} cx={x} cy={-50} r={6} />
          ))}
        </g>
      ) : (
        <path
          d={mood === "happy" ? "M-24 -56Q0 -34 24 -56" : mood === "puzzled" ? "M-26 -48Q-13 -62 0 -50T26 -52" : "M-20 -54Q0 -46 20 -54"}
          {...line}
          strokeWidth={7}
        />
      )}
    </g>
  );
}

/** Bolt from head to feet. His body is a drawing from the videos, and his face is live. */
export function Bolt({ mood, look, up }: { mood: Mood; look?: number; up?: boolean }) {
  return (
    <svg className="bolt" viewBox="0 0 686 943" role="img" aria-label={`Bolt the robot looks ${mood === "calm" ? "ready" : mood}`}>
      <image href="/art/bolt-rest.webp" width="686" height="943" style={{ opacity: up ? 0 : 1 }} />
      <image href="/art/bolt-up.webp" width="686" height="943" style={{ opacity: up ? 1 : 0 }} />
      <g transform="translate(343 384) scale(1.5)">
        <Face mood={mood} look={look} />
      </g>
    </svg>
  );
}

/** Only his head, for small places. */
export function BoltHead({ mood = "calm" }: { mood?: Mood }) {
  const ink = { stroke: "#1E1D29", strokeWidth: 10 };
  return (
    <svg className="bolt-head" viewBox="-168 -262 336 268" aria-hidden="true">
      <path className="rod" d="M0 -175V-222" {...ink} />
      <circle cy={-236} r={19} fill="#FFD343" {...ink} />
      <rect x={-160} y={-122} width={34} height={64} rx={12} fill="#9FB2C6" {...ink} />
      <rect x={126} y={-122} width={34} height={64} rx={12} fill="#9FB2C6" {...ink} />
      <rect x={-135} y={-180} width={270} height={178} rx={48} fill="#5AA9E6" {...ink} />
      <rect x={-108} y={-156} width={216} height={130} rx={32} fill="#17263C" />
      <Face mood={mood} />
    </svg>
  );
}
