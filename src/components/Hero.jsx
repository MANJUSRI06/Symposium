import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const TARGET_DATE = new Date("2027-01-21T09:00:00+05:30").getTime();

const getRemaining = (target) => {
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  };
};

const pad = (value) => String(value).padStart(2, "0");
const EASE = [0.16, 1, 0.3, 1];

const Hero = () => {
  const [timeLeft, setTimeLeft] = useState(() => getRemaining(TARGET_DATE));

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getRemaining(TARGET_DATE)), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen w-full max-w-full flex-col justify-center overflow-hidden bg-[#0c0d10] py-20 sm:py-28"
      aria-labelledby="hero-title"
    >
      <style>{`
        @keyframes arivoliSpotlight {
          0%, 78%, 100% {
            background-position: 0% 50%;
            transform: scale(1);
          }
          84% {
            background-position: 100% 50%;
            transform: scale(1.02);
          }
          92% {
            background-position: 0% 50%;
            transform: scale(1);
          }
        }

        .arivoli-cinema-word {
          font-family: 'Archivo Black', sans-serif;
          background: linear-gradient(110deg, #2D6BFF 0%, #5689FF 42%, #ffffff 50%, #5689FF 58%, #2D6BFF 100%);
          background-size: 250% 100%;
          background-position: 0% 50%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: arivoliSpotlight 8s ease-in-out infinite;
        }

        .center-script-overlay {
          font-family: 'Allura', 'Brush Script MT', cursive;
          transform: rotate(-4deg);
        }
      `}</style>

      {/* Clean Background Image — No Gradients */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <img
          src="/stage2.webp"
          alt="Knowledge Institute of Technology Campus"
          className="h-full w-full object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-[#0c0d10]/60" />
      </div>

      {/* Exact Reference Film Title Layout */}
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-5 text-center">
        {/* Top Hardcoded Line */}
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.3em] text-white/90 sm:text-xs">
          JAN 21 &bull; KIOT
        </p>

        {/* Center Massive Block "ARIVOLI" + Flat Subtle Responsive Script */}
        <div className="relative my-5 flex w-full items-center justify-center select-none sm:my-8">
          <h1
            id="hero-title"
            className="arivoli-cinema-word max-w-full text-[clamp(3.25rem,18vw,10.5rem)] font-black uppercase leading-[0.88] tracking-[-0.02em] sm:text-[clamp(4rem,12vw,10.5rem)]"
          >
            ARIVOLI
          </h1>

          <span
            aria-hidden="true"
            className="center-script-overlay pointer-events-none absolute left-1/2 top-1/2 max-w-[90vw] -translate-x-1/2 -translate-y-[38%] whitespace-nowrap text-[clamp(1.75rem,8vw,2.25rem)] font-normal leading-none text-white/90 sm:text-[clamp(2rem,4.4vw,3.6rem)]"
          >
            Where Ideas Ignite
          </span>
        </div>

        {/* Thin Crisp White Horizontal Divider Rule */}
        <div className="mt-2 h-px w-full max-w-[280px] bg-white/60 sm:mt-4 sm:max-w-3xl" />

        {/* Hardcoded Credits-Style Description */}
        <p className="mt-4 max-w-md text-[11px] leading-relaxed tracking-wide text-white/95 sm:mt-5 sm:max-w-2xl sm:text-xs">
          National Level Technical Symposium &mdash; Hosted by CSE, IT, CSBS
          &amp; AI&amp;DS at Knowledge Institute of Technology (KIOT),
          Kakapalayam, Salem.
        </p>

        {/* Inline Live Countdown & Hardcoded Stats */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white sm:mt-5 sm:gap-x-6 sm:text-xs">
          <span className="font-semibold text-[#F4C969] drop-shadow-[0_0_10px_rgba(244,201,105,0.35)]">
            {pad(timeLeft.days)}D : {pad(timeLeft.hours)}H :{" "}
            {pad(timeLeft.minutes)}M : {pad(timeLeft.seconds)}S
          </span>
          <span className="text-[#2D6BFF]">|</span>
          <span className="text-white/85">13 EVENTS &amp; WORKSHOPS</span>
        </div>

        {/* Hardcoded Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mt-7 flex w-full max-w-[280px] flex-col items-center justify-center gap-2.5 sm:mt-9 sm:max-w-none sm:flex-row sm:gap-3"
        >
          <a
            href="https://forms.gle/93B2gCwQx7P7Qi9Z7"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full justify-center !py-3.5 !text-xs sm:w-auto sm:!px-9 sm:!py-4 sm:!text-sm"
          >
            REGISTER NOW
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="#events"
            className="btn-ghost-dark w-full justify-center !py-3.5 !text-xs sm:w-auto sm:!px-9 sm:!py-4 sm:!text-sm"
          >
            EXPLORE EVENTS
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
