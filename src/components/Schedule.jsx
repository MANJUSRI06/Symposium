import { motion } from "framer-motion";
import {
  CalendarDays,
  Coffee,
  Flag,
  Lightbulb,
  MapPin,
  Mic,
  Trophy,
  UserPlus,
} from "lucide-react";
import { SITE } from "../data/site";

const SCHEDULE = [
  {
    time: "09:00 AM",
    end: "10:00",
    title: "Registration & Verification",
    desc: "Participant check-in and kit distribution",
    icon: UserPlus,
    phase: "Check-in",
  },
  {
    time: "10:00 AM",
    end: "11:00",
    title: "Inauguration Ceremony",
    desc: "Formal opening of ARIVOLI'27",
    icon: Mic,
    phase: "Opening",
  },
  {
    time: "11:00 AM",
    end: "01:00",
    title: "Technical Events & Workshops",
    desc: "Technical challenges and hands-on sessions begin",
    icon: Lightbulb,
    phase: "Build",
  },
  {
    time: "01:00 PM",
    end: "02:00",
    title: "Lunch Break",
    desc: "Lunch served at the KIOT campus",
    icon: Coffee,
    phase: "Break",
  },
  {
    time: "02:00 PM",
    end: "04:00",
    title: "Non-Technical Events",
    desc: "Fun challenges, quizzes and creative activities",
    icon: Flag,
    phase: "Play",
  },
  {
    time: "04:00 PM",
    end: "05:30",
    title: "Valedictory & Prize Distribution",
    desc: "Closing ceremony and vote of thanks",
    icon: Trophy,
    phase: "Closing",
  },
];

const EASE = [0.22, 1, 0.36, 1];

const Schedule = () => (
  <section
    id="schedule"
    className="relative scroll-mt-20 overflow-hidden bg-white py-20 text-[#4F4C53] sm:py-28"
    aria-labelledby="schedule-title"
  >
    {/* Animated blue wash so the light canvas still feels alive */}
    <motion.div
      className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#2D6BFF] opacity-[0.07] blur-[120px]"
      animate={{ y: [0, 40, 0], scale: [1, 1.12, 1] }}
      transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden="true"
    />
    <motion.div
      className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#2D6BFF] opacity-[0.05] blur-[120px]"
      animate={{ y: [0, -34, 0], scale: [1, 0.92, 1] }}
      transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden="true"
    />

    <div className="shell relative">
      {/* Section head */}
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow eyebrow-light">02 — Timeline</p>
          <h2
            id="schedule-title"
            className="mt-4 font-display text-4xl font-bold leading-[0.95] tracking-[-0.03em] text-[#080505] sm:text-5xl lg:text-6xl"
          >
            Event <span className="text-[#2D6BFF]">Schedule</span>
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#4F4C53]">
            One day, six chapters. Here is how {SITE.dateBadge} unfolds from
            check-in to the prize stage.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="pill pill-light">
            <CalendarDays className="h-3 w-3" aria-hidden="true" />
            {SITE.dateShort}
          </span>
          <span className="pill pill-light">
            <MapPin className="h-3 w-3" aria-hidden="true" />
            {SITE.college}
          </span>
        </div>
      </div>

      <div className="mt-10 h-px w-full bg-[#E5E5E8]" />

      {/* Timeline */}
      <div className="relative mt-12">
        {/* Vertical spine, animated as it enters view */}
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.1, ease: EASE }}
          style={{ transformOrigin: "top" }}
          className="absolute left-[19px] top-2 hidden h-[calc(100%-2rem)] w-px bg-gradient-to-b from-[#2D6BFF] via-[#2D6BFF]/40 to-transparent sm:block"
          aria-hidden="true"
        />

        <ol className="space-y-3 sm:space-y-4">
          {SCHEDULE.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.li
                key={item.time}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.07,
                  ease: EASE,
                }}
                className="group relative sm:pl-14"
              >
                {/* Node on the spine */}
                <span
                  className="absolute left-0 top-6 hidden h-10 w-10 items-center justify-center rounded-full border border-[#E5E5E8] bg-white text-[#2D6BFF] transition-colors duration-300 group-hover:border-[#2D6BFF] group-hover:bg-[#2D6BFF] group-hover:text-white sm:flex"
                  aria-hidden="true"
                >
                  <Icon className="h-4 w-4" />
                </span>

                <div className="relative overflow-hidden rounded-2xl border border-[#E5E5E8] bg-[#F8F8F9] px-5 py-5 transition-colors duration-300 hover:border-[#2D6BFF] sm:px-7 sm:py-6">
                  {/* Hover wash */}
                  <span
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#2D6BFF]/[0.06] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />

                  <div className="relative flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-8">
                    {/* Time block */}
                    <div className="flex shrink-0 items-center gap-3 sm:w-[11.5rem]">
                      <span
                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#080505] text-white sm:hidden"
                        aria-hidden="true"
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-mono text-sm font-medium tracking-wide text-[#080505]">
                          {item.time}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] tracking-[0.16em] text-[#4F4C53]">
                          {item.phase}
                        </p>
                      </div>
                    </div>

                    {/* Programme */}
                    <div className="min-w-0 flex-1 sm:border-l sm:border-[#E5E5E8] sm:pl-8">
                      <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-[#080505] sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#4F4C53]">{item.desc}</p>
                    </div>

                    {/* Index */}
                    <span className="hidden shrink-0 font-mono text-[11px] tracking-[0.18em] text-[#4F4C53] lg:block">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </div>
  </section>
);

export default Schedule;
