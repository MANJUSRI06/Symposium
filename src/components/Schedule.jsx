import { motion } from "framer-motion";
import { Clock, CalendarDays, MapPin } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import { SITE } from "../data/site";

const SCHEDULE = [
  {
    time: "09:00 AM",
    title: "Registration & Verification",
    desc: "Participant check-in and kit distribution",
  },
  {
    time: "10:00 AM",
    title: "Inauguration Ceremony",
    desc: "Formal opening of ARIVOLI'26",
  },
  {
    time: "11:00 AM",
    title: "Technical Events & Workshops",
    desc: "Technical challenges and hands-on sessions begin",
  },
  {
    time: "01:00 PM",
    title: "Lunch Break",
    desc: "Lunch served at the KIOT campus",
  },
  {
    time: "02:00 PM",
    title: "Non-Technical Events",
    desc: "Fun challenges, quizzes and creative activities",
  },
  {
    time: "04:00 PM",
    title: "Valedictory & Prize Distribution",
    desc: "Closing ceremony and vote of thanks",
  },
];

const Schedule = () => (
  <SectionWrapper id="schedule">
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className="section-kicker">Timeline</p>
      <h2 className="mt-3 font-display text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
        Event <span className="text-gradient">Schedule</span>
      </h2>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
        <span className="chip">
          <CalendarDays className="h-3.5 w-3.5" />
          {SITE.dateShort}
        </span>
        <span className="chip !border-indigo-400/25 !bg-indigo-400/10 !text-indigo-300">
          <MapPin className="h-3.5 w-3.5" />
          {SITE.venue}
        </span>
      </div>
    </div>

    <div className="relative mx-auto max-w-3xl">
      <div className="absolute bottom-0 left-[19px] top-0 w-px bg-gradient-to-b from-sky-400/60 via-blue-500/30 to-transparent sm:left-1/2 sm:-translate-x-1/2" />

      <div className="space-y-4 sm:space-y-6">
        {SCHEDULE.map((item, index) => (
          <motion.div
            key={item.time}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, delay: index * 0.05 }}
            className={`relative flex pl-12 sm:w-1/2 sm:pl-0 ${
              index % 2 === 0 ? "sm:pr-8" : "sm:ml-auto sm:pl-8"
            }`}
          >
            <span
              className={`absolute left-[11px] top-5 h-4 w-4 rounded-full border-2 border-sky-400 bg-ink shadow-glow sm:top-6 ${
                index % 2 === 0
                  ? "sm:left-auto sm:right-[-8px]"
                  : "sm:left-[-8px]"
              }`}
            />

            <div className="glass-card glass-card-hover w-full p-5">
              <div className="mb-2 flex items-center gap-2 font-display text-sm font-bold text-sky-300">
                <Clock className="h-4 w-4" />
                {item.time}
              </div>
              <h3 className="font-display text-base font-bold text-white sm:text-lg">
                {item.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-400">
                {item.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </SectionWrapper>
);

export default Schedule;
