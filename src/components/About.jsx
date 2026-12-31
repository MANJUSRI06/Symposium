import { Award, GraduationCap, Mail, Sparkles } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import { SITE } from "../data/site";

const ACCREDITATIONS = [
  { image: "/NAAC.png", label: "NAAC A Grade" },
  { image: "/nba-logo.png", label: "NBA" },
  { image: "/idealab.png", label: "Idea Lab" },
  { image: "/istart.png", label: "iStart" },
  { image: "/IIC.png", label: "Institution’s Innovation Council" },
  { image: "/ICTA.png", label: "ICT Academy" },
  { image: "/iste-logo.png", label: "ISTE" },
  { image: "/IEEE.png", label: "IEEE" },
];

const About = () => (
  <SectionWrapper id="about">
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className="section-kicker">Who We Are</p>
      <h2 className="mt-3 font-display text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
        About <span className="text-gradient">ARIVOLI'26</span>
      </h2>
    </div>

    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
      <div className="glass-card glass-card-hover p-7 sm:p-8">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-glow">
          <Sparkles className="h-6 w-6" />
        </div>
        <h3 className="font-display text-xl font-bold text-white">
          ARIVOLI'26
        </h3>
        <p className="mt-3 text-justify text-sm leading-relaxed text-slate-400 sm:text-base">
          ARIVOLI'26 is a National Level Technical Symposium designed to
          showcase the future of technology. It serves as a platform for
          students to exhibit their innovative ideas, technical skills, and
          creativity through a curated line-up of technical events, hands-on
          workshops and non-technical challenges.
        </p>
      </div>

      <div className="glass-card glass-card-hover p-7 sm:p-8">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-glow">
          <GraduationCap className="h-6 w-6" />
        </div>
        <h3 className="font-display text-xl font-bold text-white">
          Knowledge Institute of Technology
        </h3>
        <p className="mt-3 text-justify text-sm leading-relaxed text-slate-400 sm:text-base">
          Knowledge Institute of Technology (KIOT), Salem, is a premier
          institution approved by AICTE and affiliated with Anna University.
          Accredited with NAAC ‘A’ Grade and NBA, KIOT is an autonomous
          institution committed to quality and innovation in engineering
          education.
        </p>
      </div>
    </div>

    {/* Accreditation strip */}
    <div className="glass-card mt-10 overflow-hidden p-6 sm:p-8">
      <div className="mb-6 flex items-center justify-center gap-2 text-center">
        <Award className="h-4 w-4 text-sky-400" />
        <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-slate-400">
          Accreditations &amp; Recognitions
        </p>
      </div>

      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-ink/90 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-ink/90 to-transparent" />
        <div className="flex w-max animate-marquee gap-3 pr-3">
          {[...ACCREDITATIONS, ...ACCREDITATIONS].map((item, index) => (
            <div
              key={`${item.label}-${index}`}
              className="flex w-36 flex-shrink-0 flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-5 sm:w-44"
            >
              <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-white p-2 sm:h-20 sm:w-20">
                <img
                  loading="lazy"
                  src={item.image}
                  alt={item.label}
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="text-center text-xs font-semibold leading-tight text-slate-300">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>

    <div className="mt-10 flex justify-center">
      <a
        href={`mailto:${SITE.email}`}
        className="inline-flex items-center gap-2.5 rounded-full border border-sky-400/25 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-sky-300 backdrop-blur-md transition-colors hover:border-sky-400/60 hover:bg-sky-400/10"
      >
        <Mail className="h-4 w-4" />
        {SITE.email}
      </a>
    </div>
  </SectionWrapper>
);

export default About;
