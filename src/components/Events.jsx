import { useMemo, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Clock, Info, Users, X } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import { CATEGORIES, EVENTS } from "../data/events";
import { SITE } from "../data/site";

const Events = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedEvent, setSelectedEvent] = useState(null);

  const visibleEvents = useMemo(
    () =>
      activeCategory === "all"
        ? EVENTS
        : EVENTS.filter((e) => e.category === activeCategory),
    [activeCategory],
  );

  const counts = useMemo(
    () => ({
      all: EVENTS.length,
      technical: EVENTS.filter((e) => e.category === "technical").length,
      workshops: EVENTS.filter((e) => e.category === "workshops").length,
      nonTechnical: EVENTS.filter((e) => e.category === "nonTechnical").length,
    }),
    [],
  );

  return (
    <SectionWrapper id="events">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <p className="section-kicker">Explore</p>
        <h2 className="mt-3 font-display text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
          Events &amp; <span className="text-gradient">Workshops</span>
        </h2>
        <p className="mt-4 text-slate-400">
          13 curated challenges across technical events, hands-on workshops and
          non-technical events — pick your arena and make {SITE.dateBadge}{" "}
          count.
        </p>
      </div>

      {/* Category tabs */}
      <div className="mb-10 flex flex-wrap items-center justify-center gap-2.5">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`relative rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                isActive
                  ? "border-transparent bg-brand-gradient text-white shadow-glow"
                  : "border-sky-400/20 bg-white/[0.04] text-slate-300 backdrop-blur-md hover:border-sky-400/50 hover:text-white"
              }`}
            >
              {cat.label}
              <span
                className={`ml-2 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-white/10 text-slate-400"
                }`}
              >
                {counts[cat.id]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Workshop mandatory notice */}
      <AnimatePresence initial={false}>
        {(activeCategory === "all" || activeCategory === "workshops") && (
          <motion.div
            initial={{ opacity: 0, y: -8, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            className="mb-10 overflow-hidden"
          >
            <div className="relative flex items-start gap-4 rounded-2xl border border-amber-400/40 bg-amber-400/[0.08] p-4 backdrop-blur-xl sm:p-5">
              <div className="absolute inset-0 -z-10 rounded-2xl bg-amber-500/10 blur-2xl" />
              <span className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-amber-400/20 text-amber-300">
                <Info className="h-5 w-5" />
              </span>
              <p className="text-sm leading-relaxed text-amber-100 sm:text-[15px]">
                <span className="font-display font-bold text-amber-300">
                  Important Note:{" "}
                </span>
                Participants choosing any one workshop must remain full-day in
                the venue to be eligible for the Participation Certificate, and
                are <span className="font-semibold text-amber-200">NOT</span>{" "}
                eligible to attend Non-Technical Events.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Event cards */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6"
      >
        <AnimatePresence mode="popLayout">
          {visibleEvents.map((event, index) => (
            <motion.article
              key={event.id}
              layout
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.28, delay: index * 0.03 }}
              whileHover={{ y: -6 }}
              className="glass-card glass-card-hover group flex flex-col p-6"
            >
              <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-blue-500/10 blur-2xl transition-colors duration-500 group-hover:bg-sky-400/20" />

              <div className="relative flex items-start justify-between gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-400/10 text-sky-300 transition-all duration-300 group-hover:border-sky-400/60 group-hover:bg-brand-gradient group-hover:text-white">
                  <event.icon className="h-6 w-6" />
                </div>
                {event.category === "workshops" && (
                  <span className="chip">Workshop</span>
                )}
                {event.category === "technical" && (
                  <span className="chip !border-blue-400/25 !bg-blue-400/10 !text-blue-300">
                    Technical
                  </span>
                )}
                {event.category === "nonTechnical" && (
                  <span className="chip !border-indigo-400/25 !bg-indigo-400/10 !text-indigo-300">
                    Non-Tech
                  </span>
                )}
              </div>

              <h3 className="relative mt-5 font-display text-lg font-bold leading-snug text-white">
                {event.title}
              </h3>
              <p className="relative mt-1.5 text-sm font-medium text-sky-300/90">
                {event.tagline}
              </p>

              <div className="relative mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-slate-500" />
                  {event.teamSize}
                </span>
                {event.eligibility && (
                  <span className="inline-flex items-center gap-1.5">
                    <Info className="h-3.5 w-3.5 text-slate-500" />
                    {event.eligibility}
                  </span>
                )}
              </div>

              <p className="relative mt-4 line-clamp-3 text-sm leading-relaxed text-slate-400">
                {event.description}
              </p>

              <div className="relative mt-auto flex items-center gap-3 pt-6">
                <button
                  type="button"
                  onClick={() => setSelectedEvent(event)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-sky-400/25 bg-white/[0.04] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-100 transition-colors hover:border-sky-400/60 hover:bg-sky-400/10"
                >
                  View Details
                </button>
                <a
                  href={SITE.registerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex-1 !px-4 !py-2.5 !text-xs"
                >
                  Register
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Global rule book callout */}
      <div className="mt-14 flex flex-col items-center justify-between gap-4 rounded-2xl border border-sky-400/20 bg-white/[0.04] p-6 backdrop-blur-xl sm:flex-row sm:p-7">
        <div className="text-center sm:text-left">
          <h3 className="font-display text-lg font-bold text-white">
            Event Rules &amp; Guidelines
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            Read the official rule book before registering for any event or
            workshop.
          </p>
        </div>
        <a
          href={SITE.rulebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost w-full flex-shrink-0 sm:w-auto"
        >
          <BookOpen className="h-4 w-4" />
          OPEN RULE BOOK
        </a>
      </div>

      <AnimatePresence>
        {selectedEvent && (
          <EventModal
            event={selectedEvent}
            onClose={() => setSelectedEvent(null)}
          />
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
};

const EventModal = ({ event, onClose }) => {
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center p-3 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${event.title} details`}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-ink/80 backdrop-blur-md"
      />

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.97 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="glass-card relative z-10 flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden border-sky-400/30 shadow-glow-lg"
      >
        {/* Header */}
        <div className="relative flex items-start gap-4 border-b border-white/10 p-5 pr-14 sm:p-6 sm:pr-16">
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-glow">
            <event.icon className="h-6 w-6" />
          </div>
          <div className="min-w-0">
            <h3 className="font-display text-xl font-bold leading-snug text-white sm:text-2xl">
              {event.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-sky-300">
              {event.tagline}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="absolute right-4 top-4 rounded-full border border-white/10 bg-white/[0.06] p-2 text-slate-300 transition-colors hover:border-sky-400/50 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-5 overflow-y-auto p-5 sm:p-6">
          <div className="flex flex-wrap gap-2.5">
            <span className="chip">
              <Users className="h-3.5 w-3.5" />
              {event.teamSize}
            </span>
            {event.eligibility && (
              <span className="chip !border-indigo-400/25 !bg-indigo-400/10 !text-indigo-300">
                <Info className="h-3.5 w-3.5" />
                {event.eligibility}
              </span>
            )}
            <span className="chip !border-blue-400/25 !bg-blue-400/10 !text-blue-300">
              <Clock className="h-3.5 w-3.5" />
              {event.category === "workshops"
                ? "Full Day"
                : event.category === "technical"
                  ? "Technical Event"
                  : "Non-Technical Event"}
            </span>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-slate-300">
              Description
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              {event.description}
            </p>
          </div>

          {event.note && (
            <p className="rounded-xl border border-amber-400/25 bg-amber-400/[0.07] p-4 text-xs italic text-amber-200/90">
              {event.note}
            </p>
          )}
        </div>

        {/* Footer actions */}
        <div className="flex flex-col gap-3 border-t border-white/10 bg-white/[0.02] p-5 sm:flex-row sm:p-6">
          <a
            href={SITE.rulebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost flex-1 !py-3"
          >
            <BookOpen className="h-4 w-4" />
            RULE BOOK
          </a>
          <a
            href={SITE.registerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary flex-1 !py-3"
          >
            REGISTER NOW
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </motion.div>
    </div>,
    document.body,
  );
};

export default Events;
