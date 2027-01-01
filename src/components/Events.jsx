import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Info,
  Users,
  X,
} from "lucide-react";
import { CATEGORIES, EVENTS } from "../data/events";
import { SITE } from "../data/site";

const CATEGORY_LABEL = {
  technical: "Technical",
  workshops: "Workshop",
  nonTechnical: "Non-Tech",
};

const CATEGORY_LONG = {
  technical: "Technical Event",
  workshops: "Full Day Workshop",
  nonTechnical: "Non-Technical Event",
};

const EASE = [0.22, 1, 0.36, 1];
const EVENT_CATEGORIES = CATEGORIES.filter((category) => category.id !== "all");

const Events = ({ onStopMusic, onPauseMusic, onResumeMusic }) => {
  const [activeCategory, setActiveCategory] = useState("technical");
  const [selectedEvent, setSelectedEvent] = useState(null);

  const visibleEvents = useMemo(
    () => EVENTS.filter((e) => e.category === activeCategory),
    [activeCategory],
  );

  const counts = useMemo(() => {
    const map = { all: EVENTS.length };
    for (const event of EVENTS) {
      map[event.category] = (map[event.category] || 0) + 1;
    }
    return map;
  }, []);

  const showWorkshopNotice = activeCategory === "workshops";
  const activeCategoryIndex = EVENT_CATEGORIES.findIndex(
    (category) => category.id === activeCategory,
  );
  const previousCategory =
    EVENT_CATEGORIES[
      (activeCategoryIndex - 1 + EVENT_CATEGORIES.length) %
        EVENT_CATEGORIES.length
    ];
  const nextCategory =
    EVENT_CATEGORIES[(activeCategoryIndex + 1) % EVENT_CATEGORIES.length];

  const changeCategory = (categoryId) => {
    if (categoryId === activeCategory) return;
    onStopMusic();
    setActiveCategory(categoryId);
  };

  return (
    <section
      id="events"
      className="relative scroll-mt-20 overflow-hidden py-20 sm:py-28"
      aria-labelledby="events-title"
    >
      <div className="shell">
        {/* Section head */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow eyebrow-dark">01 — Explore</p>
            <h2
              id="events-title"
              className="mt-4 font-display text-4xl font-bold leading-[0.95] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl"
            >
              Events &amp; <span className="text-[#2D6BFF]">Workshops</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A6A5AA]">
              {EVENTS.length} curated challenges across technical events,
              hands-on workshops and non-technical events — pick your arena and
              make {SITE.dateBadge} count.
            </p>
          </div>
          <div className="hidden shrink-0 text-right sm:block">
            <p className="eyebrow eyebrow-dark">Total</p>
            <p className="mt-3 font-display text-6xl font-bold leading-none tracking-[-0.04em] text-white">
              {String(EVENTS.length).padStart(2, "0")}
            </p>
          </div>
        </div>

        <div className="mt-10 h-px w-full bg-[#2F3340]" />

        {/* Category filter — segmented rail with a shared blue marker */}
        <LayoutGroup id="event-filters">
          <div
            role="tablist"
            aria-label="Event categories"
            className="mt-8 flex flex-wrap items-center justify-center gap-2"
          >
            {EVENT_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="event-grid"
                  onClick={() => changeCategory(cat.id)}
                  className={`relative isolate shrink-0 rounded-full border px-2 py-2 text-xs font-semibold transition-colors duration-200 focus-visible:outline-none sm:px-4 sm:py-2.5 sm:text-sm ${
                    isActive
                      ? "border-[#2D6BFF] text-white"
                      : "border-[#2F3340] text-[#A6A5AA] hover:border-[#6E7687] hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="event-filter-active"
                      className="absolute inset-0 -z-10 rounded-full bg-[#2D6BFF]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {cat.label}
                  <span
                    className={`ml-2 font-mono text-[10px] font-medium tracking-wider ${
                      isActive ? "text-white/80" : "text-[#6E7687]"
                    }`}
                  >
                    {String(counts[cat.id] || 0).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        {/* Workshop notice */}
        <AnimatePresence initial={false}>
          {showWorkshopNotice && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: EASE }}
              className="overflow-hidden"
            >
              <div className="mt-6 flex items-start gap-4 rounded-2xl border border-[#2F3340] bg-[#131316] px-5 py-4 sm:px-6">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2D6BFF] text-white">
                  <Info className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="text-sm leading-relaxed text-[#F5F4F4] sm:text-[15px]">
                  <span className="font-display font-bold text-white">
                    Important Note:{" "}
                  </span>
                  Participants choosing any one workshop must remain full-day in
                  the venue to be eligible for the Participation Certificate,
                  and are <span className="font-semibold text-white">NOT</span>{" "}
                  eligible to attend Non-Technical Events.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Event grid — every card pinned to one identical size */}
        <motion.div
          layout
          id="event-grid"
          role="tabpanel"
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          transition={{ duration: 0.3, ease: EASE }}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleEvents.map((event, index) => {
              const Icon = event.icon;
              return (
                <motion.article
                  key={event.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.28, delay: index * 0.04, ease: EASE }}
                  className="group relative flex min-h-[336px] flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-[#2F3340] bg-[#131316] p-6 transition-colors duration-200 hover:border-[#6E7687] sm:p-7"
                >
                  <div className="min-h-0">
                    <div className="flex items-start justify-between gap-4">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#2F3340] bg-[#080505] text-[#2D6BFF]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.14em] text-[#6E7687]">
                        {String(EVENTS.indexOf(event) + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <p className="eyebrow eyebrow-dark mt-6">
                      {CATEGORY_LABEL[event.category]}
                    </p>

                    <h3 className="mt-2 line-clamp-2 font-display text-2xl font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-[1.7rem]">
                      {event.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-[15px] leading-snug text-[#A6A5AA]">
                      {event.tagline}
                    </p>
                  </div>

                  <div className="flex flex-col gap-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="pill pill-dark !bg-[#080505]">
                        <Users className="h-3 w-3" aria-hidden="true" />
                        {event.teamSize}
                      </span>
                      {event.eligibility && (
                        <span className="pill pill-dark !bg-[#080505]">
                          {event.eligibility}
                        </span>
                      )}
                      <span className="pill pill-dark !bg-[#080505]">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {CATEGORY_LONG[event.category]}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 border-t border-[#2F3340] pt-4">
                      <button
                        type="button"
                        onClick={() => {
                          onPauseMusic();
                          setSelectedEvent(event);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#2F3340] bg-[#080505] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F5F4F4] transition-colors hover:border-[#6E7687]"
                      >
                        Details
                      </button>
                      <a
                        href={SITE.registerUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary !px-4 !py-2 !text-[11px] !font-semibold !tracking-[0.14em]"
                      >
                        REGISTER
                        <ArrowUpRight
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <nav
          aria-label="Browse event categories"
          className="mt-8 flex items-center justify-between gap-3"
        >
          <button
            type="button"
            onClick={() => changeCategory(previousCategory.id)}
            aria-label={`Previous category: ${previousCategory.label}`}
            className="inline-flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full border border-[#2F3340] px-3 py-2.5 text-center text-xs font-semibold text-[#A6A5AA] transition-colors hover:border-[#6E7687] hover:text-white sm:text-sm"
          >
            <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{previousCategory.label}</span>
          </button>
          <button
            type="button"
            onClick={() => changeCategory(nextCategory.id)}
            aria-label={`Next category: ${nextCategory.label}`}
            className="inline-flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full border border-[#2F3340] px-3 py-2.5 text-center text-xs font-semibold text-[#A6A5AA] transition-colors hover:border-[#6E7687] hover:text-white sm:text-sm"
          >
            <span>{nextCategory.label}</span>
            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {selectedEvent && (
          <EventModal
            event={selectedEvent}
            onClose={() => {
              setSelectedEvent(null);
              onResumeMusic();
            }}
          />
        )}
      </AnimatePresence>
    </section>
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

  const Icon = event.icon;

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
        className="absolute inset-0 bg-[#080505]/85 backdrop-blur-sm"
      />

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.24, ease: EASE }}
        className="relative z-10 flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#2F3340] bg-[#131316]"
      >
        {/* Header */}
        <div className="flex items-start gap-4 px-6 pb-6 pt-6 sm:px-8">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#2F3340] bg-[#080505] text-[#2D6BFF]">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0 pr-8">
            <p className="eyebrow eyebrow-dark">
              {CATEGORY_LABEL[event.category]}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold leading-tight tracking-[-0.03em] text-white sm:text-[2rem]">
              {event.title}
            </h3>
            <p className="mt-1.5 text-sm text-[#F5F4F4]">{event.tagline}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#2F3340] bg-[#080505] text-[#F5F4F4] transition-colors hover:border-[#6E7687] sm:right-6 sm:top-6"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mx-6 h-px bg-[#2F3340] sm:mx-8" />

        {/* Body */}
        <div className="space-y-6 overflow-y-auto px-6 py-6 sm:px-8">
          <div className="flex flex-wrap gap-2">
            <span className="pill pill-dark !bg-[#080505]">
              <Users className="h-3 w-3" aria-hidden="true" />
              {event.teamSize}
            </span>
            {event.eligibility && (
              <span className="pill pill-dark !bg-[#080505]">
                {event.eligibility}
              </span>
            )}
            <span className="pill pill-dark !bg-[#080505]">
              <Clock className="h-3 w-3" aria-hidden="true" />
              {CATEGORY_LONG[event.category]}
            </span>
          </div>

          <div>
            <h4 className="eyebrow eyebrow-dark">Description</h4>
            <p className="mt-3 text-[15px] leading-relaxed text-[#F5F4F4]">
              {event.description}
            </p>
          </div>
        </div>

        {/* Footer action */}
        <div className="border-t border-[#2F3340] bg-[#131316] p-5 sm:p-6">
          <a
            href={SITE.registerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full !py-3.5"
          >
            REGISTER NOW
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </motion.div>
    </div>,
    document.body,
  );
};

export default Events;