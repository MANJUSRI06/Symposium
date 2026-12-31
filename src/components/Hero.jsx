import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  MapPin,
  Sparkles,
} from "lucide-react";
import { SITE } from "../data/site";

const getRemaining = (target) => {
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  };
};

const CountdownUnit = ({ value, label }) => (
  <div className="flex flex-col items-center">
    <div className="glass-card flex h-16 w-16 items-center justify-center sm:h-20 sm:w-20">
      <span className="font-display text-2xl font-bold text-white sm:text-3xl">
        {String(value).padStart(2, "0")}
      </span>
    </div>
    <span className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400 sm:text-xs">
      {label}
    </span>
  </div>
);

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
      className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28 sm:pt-32"
    >
      {/* Decorative orbs */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-16 h-72 w-72 -translate-x-1/2 rounded-full bg-sky-500/20 blur-[110px] sm:h-96 sm:w-96" />
        <div className="absolute -bottom-24 left-[-10%] h-[420px] w-[420px] rounded-full bg-indigo-600/10 blur-[130px]" />
        <div className="absolute right-[-6%] top-1/4 hidden h-[360px] w-[360px] rounded-full bg-sky-500/10 blur-[120px] lg:block" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 flex flex-wrap items-center justify-center gap-2.5"
          >
            <span className="chip">
              <Sparkles className="h-3.5 w-3.5" />
              National Level Technical Symposium
            </span>
          </motion.div>

          <motion.img
            src="/arivoli-logo.png"
            alt="ARIVOLI'26"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="h-auto w-full max-w-[340px] object-contain drop-shadow-[0_0_40px_rgba(56,189,248,0.35)] sm:max-w-[560px] lg:max-w-[680px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 flex items-center gap-3"
          >
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-sky-400/60" />
            <span className="font-display text-sm font-bold tracking-[0.35em] text-sky-300 sm:text-base">
              2K&apos;27
            </span>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-sky-400/60" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="sr-only"
          >
            ARIVOLI'27 – National Level Technical Symposium
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-3 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            Where <span className="font-semibold text-sky-300">Innovation</span>{" "}
            meets{" "}
            <span className="font-semibold text-indigo-300">Intelligence</span>{" "}
            — a celebration of technology, creativity and problem-solving hosted
            by KIOT, Salem.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-2.5"
          >
            <span className="w-full text-center text-[10px] font-display uppercase tracking-[0.25em] text-slate-500 sm:w-auto">
              Hosted by
            </span>
            {SITE.departments.map((dept) => (
              <span
                key={dept}
                className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-display text-xs font-bold tracking-widest text-slate-200 sm:text-sm"
              >
                {dept}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center"
          >
            <div className="glass-card flex items-center gap-3 px-5 py-3">
              <CalendarDays className="h-5 w-5 flex-shrink-0 text-sky-400" />
              <span className="font-display text-sm font-bold tracking-wide text-white">
                {SITE.dateLabel}
              </span>
            </div>
            <div className="glass-card flex items-center gap-3 px-5 py-3">
              <MapPin className="h-5 w-5 flex-shrink-0 text-indigo-400" />
              <span className="font-display text-sm font-bold tracking-wide text-white">
                {SITE.venue}
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-8 flex items-center justify-center gap-3 sm:gap-5"
          >
            <CountdownUnit value={timeLeft.days} label="Days" />
            <CountdownUnit value={timeLeft.hours} label="Hours" />
            <CountdownUnit value={timeLeft.minutes} label="Mins" />
            <CountdownUnit value={timeLeft.seconds} label="Secs" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
          >
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              href={SITE.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              REGISTER NOW
              <ArrowUpRight className="h-4 w-4" />
            </motion.a>
          </motion.div>

          <p className="mt-8 text-xs text-slate-500">
            {SITE.college} · {SITE.venue}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
