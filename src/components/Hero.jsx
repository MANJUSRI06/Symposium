import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { SITE } from "../data/site";
import { EVENTS } from "../data/events";
import CircuitFX from "./CircuitFX";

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
const EASE = [0.22, 1, 0.36, 1];

const CountdownUnit = ({ value, label }) => (
  <div className="flex flex-col gap-2">
    <span className="font-mono text-3xl font-medium tabular-nums leading-none tracking-tight text-white sm:text-4xl">
      {pad(value)}
    </span>
    <span className="eyebrow eyebrow-dark !tracking-[0.2em]">{label}</span>
  </div>
);

const STATS = [
  { value: pad(EVENTS.length), label: "Events & Workshops" },
  { value: "03", label: "Categories" },
  { value: "05", label: "Departments" },
];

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
      className="relative isolate overflow-hidden py-0"
      // transparent so the fixed ambient backdrop shows through
      style={{ background: "transparent" }}
      aria-labelledby="hero-title"
    >
      {/* Circuit traces — hero only */}
      <CircuitFX />

      {/* Editorial grid + animated blue accent blooms */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="bg-grid-dark absolute inset-0" />
        <motion.div
          className="absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-[#2D6BFF] opacity-[0.14] blur-[130px]"
          animate={{ scale: [1, 1.18, 1], opacity: [0.12, 0.2, 0.12] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -left-32 bottom-10 h-[320px] w-[320px] rounded-full bg-[#7096FF] opacity-[0.08] blur-[120px]"
          animate={{ scale: [1, 1.14, 1], x: [0, 30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-x-0 bottom-0 h-px bg-[#2F3340]" />
      </div>

      <div className="shell relative pb-16 pt-28 sm:pb-20 sm:pt-36 lg:pb-24 lg:pt-40">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          {/* —— Left: display typography —— */}
          <div className="min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="flex flex-wrap items-center gap-2"
            >
              <span className="pill pill-dark">
                <CalendarDays className="h-3 w-3" aria-hidden="true" />
                {SITE.dateBadge}
              </span>
              <span className="pill pill-dark">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {SITE.college}
              </span>
            </motion.div>

            <motion.h1
              id="hero-title"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
              className="mt-8 font-display text-[clamp(3.25rem,8.5vw,7.5rem)] font-bold leading-[0.85] tracking-[-0.04em] text-white"
            >
              ARIVOLI
              <span className="text-[#2D6BFF]">&rsquo;27</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: EASE }}
              className="mt-6 max-w-xl text-lg leading-snug text-[#F5F4F4] sm:text-xl"
            >
              {SITE.subtitle} — a day of code, ideas and contests built for the
              next generation of engineers.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26, ease: EASE }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <a
                href={SITE.registerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary !px-8 !py-4 !text-sm"
              >
                REGISTER NOW
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#events" className="btn-ghost-dark !px-8 !py-4 !text-sm">
                EXPLORE EVENTS
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.div>

            {/* Hosting departments — monospace instrument row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34, ease: EASE }}
              className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[#2F3340] pt-6"
            >
              <span className="eyebrow eyebrow-dark">Hosted by</span>
              {SITE.departments.map((dept) => (
                <span
                  key={dept}
                  className="rounded-md border border-[#2F3340] px-2 py-1 font-mono text-[11px] font-medium tracking-[0.08em] text-[#F5F4F4]"
                >
                  {dept}
                </span>
              ))}
            </motion.div>
          </div>

          {/* —— Right: venue pane + official marks —— */}
          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
            className="flex min-w-0 flex-col gap-4 self-end"
          >
            {/* Date + live countdown instrument card */}
            <div className="rounded-2xl border border-[#2F3340] bg-[#131316] p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <span className="eyebrow eyebrow-dark">Event date</span>
                <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A6A5AA]">
                  <span
                    className="relative flex h-1.5 w-1.5"
                    aria-hidden="true"
                  >
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2D6BFF] opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#2D6BFF]" />
                  </span>
                  IST
                </span>
              </div>

              <p className="mt-4 font-display text-xl font-semibold tracking-[-0.02em] text-white">
                {SITE.dateLabel}
              </p>

              <div className="mt-6 grid grid-cols-4 gap-4 border-t border-[#2F3340] pt-6">
                <CountdownUnit value={timeLeft.days} label="Days" />
                <CountdownUnit value={timeLeft.hours} label="Hrs" />
                <CountdownUnit value={timeLeft.minutes} label="Min" />
                <CountdownUnit value={timeLeft.seconds} label="Sec" />
              </div>
            </div>

            {/* Venue line */}
            <div className="flex items-start gap-3 rounded-2xl border border-[#2F3340] bg-[#131316] p-5">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[#2D6BFF]"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="eyebrow eyebrow-dark">Venue</p>
                <p className="mt-2 text-sm font-semibold text-white">
                  {SITE.venue}
                </p>
                <p className="mt-0.5 text-sm text-[#A6A5AA]">
                  Kakapalayam, Salem
                </p>
              </div>
            </div>
          </motion.aside>
        </div>

        {/* Stats rail */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.42, ease: EASE }}
          className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#2F3340] bg-[#2F3340] sm:grid-cols-3"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="bg-[#131316] px-5 py-6 sm:px-7">
              <p className="font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                {stat.value}
              </p>
              <p className="eyebrow eyebrow-dark mt-2">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
