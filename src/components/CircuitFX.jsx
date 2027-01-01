import { motion } from "framer-motion";

/**
 * CircuitFX — circuit-board traces with travelling pulses.
 *
 * Pure decoration for the hero only: 90° routed paths at low opacity, each
 * with a small light pulse running along it, plus softly blinking nodes.
 */
const TRACES = [
  "M -40 120 H 210 L 270 180 H 420",
  "M 180 -20 V 150 L 240 210 H 360",
  "M 520 60 H 760 L 820 120 H 980",
  "M 620 -20 V 90 L 680 150 V 260",
  "M -20 420 H 180 L 240 480 H 420",
  "M 300 380 V 520 L 360 580 V 700",
  "M 700 420 H 900 L 960 480 H 1080",
  "M 860 340 V 430 L 920 490 V 600",
  "M 60 760 H 240 L 300 820 H 460",
  "M 400 700 V 840 L 460 900 V 1040",
  "M 720 760 H 940 L 1000 820 H 1120",
  "M 980 640 V 740 L 1040 800 V 920",
  "M 140 1080 H 360 L 420 1140 H 600",
  "M 520 1000 V 1140 L 580 1200 V 1320",
  "M 840 1080 H 1060 L 1120 1140 H 1240",
  "M 1000 960 V 1060 L 1060 1120 V 1240",
  "M 760 168 V 300 L 820 360 H 960",
  "M 40 168 V 260 L 100 320 H 220",
];

const NODES = [
  [420, 180],
  [980, 120],
  [680, 260],
  [240, 480],
  [360, 700],
  [1080, 480],
  [920, 600],
  [300, 820],
  [460, 1040],
  [1120, 820],
  [1040, 920],
  [600, 1140],
  [580, 1320],
  [1240, 1140],
  [1060, 1240],
  [960, 360],
  [220, 320],
];

const CIRCUIT_VIEWBOX = "0 0 1240 1340";

const CircuitFX = () => (
  <div
    className="pointer-events-none absolute inset-0 opacity-[0.55]"
    aria-hidden="true"
    style={{
      maskImage:
        "radial-gradient(ellipse 80% 70% at 50% 30%, black 20%, transparent 85%)",
      WebkitMaskImage:
        "radial-gradient(ellipse 80% 70% at 50% 30%, black 20%, transparent 85%)",
    }}
  >
    <svg
      className="h-full w-full"
      viewBox={CIRCUIT_VIEWBOX}
      preserveAspectRatio="xMidYMin slice"
      fill="none"
      aria-hidden="true"
    >
      {TRACES.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          stroke="#2D6BFF"
          strokeWidth="1"
          strokeLinecap="square"
          strokeLinejoin="miter"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.34 }}
          transition={{
            pathLength: {
              duration: 1.8,
              delay: i * 0.06,
              ease: "easeInOut",
            },
            opacity: { duration: 1, delay: i * 0.06 },
          }}
        />
      ))}

      {TRACES.map((d, i) => (
        <motion.path
          key={`pulse-${d}`}
          d={d}
          stroke="#8FB3FF"
          strokeWidth="2"
          strokeLinecap="round"
          pathLength="0.06"
          initial={{ strokeDashoffset: 0 }}
          animate={{ strokeDashoffset: 1 }}
          transition={{
            duration: 3.4 + (i % 4) * 0.8,
            repeat: Infinity,
            ease: "linear",
            delay: i * 0.35,
          }}
          style={{
            strokeDasharray: "0.06 1",
            opacity: 0.5,
          }}
        />
      ))}

      {NODES.map(([x, y], i) => (
        <motion.circle
          key={`n-${x}-${y}`}
          cx={x}
          cy={y}
          r="3.5"
          fill="#2D6BFF"
          initial={{ opacity: 0.2 }}
          animate={{ opacity: [0.2, 0.55, 0.2] }}
          transition={{
            duration: 4 + (i % 3),
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.25,
          }}
        />
      ))}
    </svg>
  </div>
);

export default CircuitFX;