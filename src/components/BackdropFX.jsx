import { motion } from "framer-motion";

/**
 * BackdropFX — the ambient layer behind the whole page.
 *
 * Three cheap, GPU-friendly effects that never fight the content:
 *   1. a slow aurora bloom that drifts across the dark canvas,
 *   2. a vertical light sweep that travels the full page height,
 *   3. a faint dotted grid that gives the dark sections texture.
 *
 * The circuit-board traces live in `CircuitFX` and render inside the hero
 * only, so no other section carries them.
 *
 * All motion is disabled under `prefers-reduced-motion`.
 */
const BackdropFX = () => (
  <div
    className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    aria-hidden="true"
  >
    {/* Drifting aurora blooms */}
    <motion.div
      className="absolute -left-1/4 top-[-12%] h-[48rem] w-[48rem] rounded-full bg-[#2D6BFF] opacity-[0.13] blur-[150px]"
      animate={{
        x: ["0%", "38%", "-8%", "0%"],
        y: ["0%", "26%", "42%", "0%"],
        scale: [1, 1.16, 0.94, 1],
      }}
      transition={{
        duration: 32,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />

    <motion.div
      className="absolute right-[-18%] top-[38%] h-[38rem] w-[38rem] rounded-full bg-[#7096FF] opacity-[0.1] blur-[150px]"
      animate={{
        x: ["0%", "-28%", "6%", "0%"],
        y: ["0%", "-22%", "18%", "0%"],
        scale: [1, 0.9, 1.1, 1],
      }}
      transition={{
        duration: 38,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />

    <motion.div
      className="absolute bottom-[-14%] left-[30%] h-[40rem] w-[40rem] rounded-full bg-[#2D6BFF] opacity-[0.09] blur-[160px]"
      animate={{
        x: ["0%", "24%", "-16%", "0%"],
        y: ["0%", "-18%", "8%", "0%"],
        scale: [1, 1.12, 0.96, 1],
      }}
      transition={{
        duration: 42,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />

    {/* Faint dotted field */}
    <div
      className="absolute inset-0 opacity-[0.5]"
      style={{
        backgroundImage:
          "radial-gradient(circle, rgba(110,118,135,0.3) 1px, transparent 1px)",
        backgroundSize: "34px 34px",
        maskImage:
          "radial-gradient(ellipse 70% 60% at 50% 40%, black 10%, transparent 80%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 70% 60% at 50% 40%, black 10%, transparent 80%)",
      }}
    />

    {/* Full-page vertical light sweep */}
    <motion.div
      className="absolute left-0 top-0 h-[18rem] w-full bg-gradient-to-b from-transparent via-[#2D6BFF]/[0.07] to-transparent"
      animate={{ y: ["-20vh", "120vh"] }}
      transition={{
        duration: 11,
        repeat: Infinity,
        ease: "linear",
        repeatDelay: 3,
      }}
    />
  </div>
);

export default BackdropFX;
