import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SITE } from "../data/site";
import { EVENTS } from "../data/events";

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
  const target = new Date(SITE.dateISO).getTime();
  const [timeLeft, setTimeLeft] = useState(() => getRemaining(target));

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getRemaining(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen flex-col justify-center overflow-hidden py-0"
      aria-labelledby="hero-title"
    >
      <style>{`
        @keyframes hoverBeamRun {
          0% { background-position: 150% 50%; }
          100% { background-position: -150% 50%; }
        }

        .arivoli-title-hover {
          font-family: 'Archivo Black', sans-serif;
          background: linear-gradient(110deg, #2D6BFF 0%, #2D6BFF 40%, #dbeafe 50%, #2D6BFF 60%, #2D6BFF 100%);
          background-size: 250% 100%;
          background-position: 0% 50%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          filter: drop-shadow(0 10px 28px rgba(45, 107, 255, 0.35));
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), filter 0.5s ease;
        }

        .arivoli-title-hover:hover {
          animation: hoverBeamRun 1.4s ease-in-out infinite;
          transform: scale(1.03);
          filter: drop-shadow(0 14px 42px rgba(45, 107, 255, 0.75));
        }

        .signature-script {
          font-family: 'Great Vibes', 'Brush Script MT', cursive;
          text-shadow: 0 4px 16px rgba(0, 0, 0, 0.98), 0 0 12px rgba(255, 255, 255, 0.4);
        }

        @media (min-width: 640px) {
          .signature-script {
            transform: rotate(-3deg);
          }
        }
      `}</style>

      {/* KIOT College Background Image + Dark Cinema Gradient */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <img
          src="/kiotcollege.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07080d]/85 via-[#07080d]/50 to-[#07080d]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,#07080d_92%)]" />
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2D6BFF]/15 blur-[140px]" />
      </div>

      {/* Pure Film Title Layout */}
      <div className="shell relative flex flex-col items-center px-4 py-28 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#D8D8DF]/85 sm:text-xs">
          {SITE.dateBadge} &nbsp;&bull;&nbsp; {SITE.college}
        </p>

        {/* Center Massive Block Title "ARIVOLI" + Sleek Calligraphy Signature */}
        <div className="relative mb-6 mt-6 flex w-full flex-col items-center justify-center select-none sm:mb-10 sm:mt-8">
          <h1
            id="hero-title"
            className="arivoli-title-hover cursor-pointer text-[clamp(3.8rem,14vw,12rem)] font-black uppercase leading-[0.88] tracking-[-0.02em]"
          >
            ARIVOLI
          </h1>

          <span
            aria-hidden="true"
            className="signature-script pointer-events-none -mt-1 text-[clamp(1.5rem,5.5vw,3.8rem)] font-normal leading-none tracking-wide text-white sm:-mt-4 sm:absolute sm:bottom-0 sm:left-1/2 sm:-translate-x-1/2 sm:translate-y-[60%]"
          >
            Where Ideas Ignite
          </span>
        </div>

        {/* Thin White Horizontal Divider Line */}
        <div className="mt-2 h-px w-full max-w-4xl bg-white/55" />

        {/* Clean Credits-Style Description Block */}
        <p className="mt-5 max-w-3xl text-xs leading-relaxed tracking-wide text-[#D8D8DF]/85 sm:text-sm">
          {SITE.subtitle} &mdash; Hosted by {SITE.departments.join(", ")} at{" "}
          {SITE.venue}, Kakapalayam, Salem.
        </p>

        {/* Inline Live Countdown & Stats Strip */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/90 sm:text-xs">
          <span>
            {pad(timeLeft.days)}D : {pad(timeLeft.hours)}H :{" "}
            {pad(timeLeft.minutes)}M : {pad(timeLeft.seconds)}S
          </span>
          <span className="hidden text-[#2D6BFF] sm:inline">|</span>
          <span className="text-[#A6A5AA]">
            {pad(EVENTS.length)} EVENTS &amp; WORKSHOPS
          </span>
        </div>

        {/* Clean Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a
            href={SITE.registerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary !px-9 !py-4 !text-sm shadow-[0_0_28px_rgba(45,107,255,0.45)]"
          >
            REGISTER NOW
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a href="#events" className="btn-ghost-dark !px-9 !py-4 !text-sm">
            EXPLORE EVENTS
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
