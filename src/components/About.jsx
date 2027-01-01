import { motion } from "framer-motion";
import { Award, GraduationCap, Sparkles } from "lucide-react";
import { SITE } from "../data/site";

const ACCREDITATIONS = [
  { image: "/NAAC.png", label: "NAAC A Grade" },
  { image: "/nba-logo.png", label: "NBA" },
  { image: "/idealab.png", label: "Idea Lab" },
  { image: "/istart.png", label: "iStart" },
  { image: "/IIC.png", label: "Institution's Innovation Council" },
  { image: "/ICTA.png", label: "ICT Academy" },
  { image: "/iste-logo.png", label: "ISTE" },
  { image: "/IEEE.png", label: "IEEE" },
];

const FACTS = [
  { value: "01", label: "Day" },
  { value: "13", label: "Events & Workshops" },
  { value: "05", label: "Departments" },
  { value: "1", label: "Campus" },
];

const EASE = [0.22, 1, 0.36, 1];

const reveal = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0 },
};

const About = () => (
  <section
    id="about"
    className="relative scroll-mt-20 overflow-hidden bg-white py-20 text-[#4F4C53] sm:py-28"
    aria-labelledby="about-title"
  >
    <div className="shell">
      <div className="max-w-2xl">
        <p className="eyebrow eyebrow-light">03 — Who We Are</p>
        <h2
          id="about-title"
          className="mt-4 font-display text-4xl font-bold leading-[0.95] tracking-[-0.03em] text-[#080505] sm:text-5xl lg:text-6xl"
        >
          About <span className="text-[#2D6BFF]">ARIVOLI&rsquo;27</span>
        </h2>
      </div>

      <div className="mt-10 h-px w-full bg-[#E5E5E8]" />

      {/* Two editorial columns, hairline rule between them */}
      <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-0">
        <div className="lg:pr-12">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E5E8] bg-[#F8F8F9] text-[#080505]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <h3 className="font-display text-2xl font-bold tracking-[-0.03em] text-[#080505]">
              {SITE.name}
            </h3>
          </div>
          <p className="mt-5 text-[15px] leading-relaxed text-[#4F4C53] sm:text-base">
            ARIVOLI&rsquo;27 is a National Level Technical Symposium designed to
            showcase the future of technology. It serves as a platform for
            students to exhibit their innovative ideas, technical skills, and
            creativity through a curated line-up of technical events, hands-on
            workshops and non-technical challenges.
          </p>
        </div>

        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="border-t border-[#E5E5E8] pt-10 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E5E8] bg-[#F8F8F9] text-[#080505]">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
            </span>
            <h3 className="font-display text-2xl font-bold tracking-[-0.03em] text-[#080505]">
              Knowledge Institute of Technology
            </h3>
          </div>
          <p className="mt-5 text-[15px] leading-relaxed text-[#4F4C53] sm:text-base">
            Knowledge Institute of Technology (KIOT), Salem, is a premier
            institution approved by AICTE and affiliated with Anna University.
            Accredited with NAAC &lsquo;A&rsquo; Grade and NBA, KIOT is an
            autonomous institution committed to quality and innovation in
            engineering education.
          </p>
        </motion.div>
      </div>

      {/* Facts rail */}
      <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#E5E5E8] bg-[#E5E5E8] sm:grid-cols-4">
        {FACTS.map((fact, i) => (
          <motion.div
            key={fact.label}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45, delay: i * 0.08, ease: EASE }}
            className="flex flex-col bg-[#F8F8F9] px-5 py-6 sm:px-7"
          >
            <dt className="eyebrow eyebrow-light order-2 mt-2">{fact.label}</dt>
            <dd className="order-1 font-display text-3xl font-bold tracking-[-0.03em] text-[#080505] sm:text-4xl">
              {fact.value}
            </dd>
          </motion.div>
        ))}
      </dl>

      {/* Accreditation strip */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="mt-6 overflow-hidden rounded-2xl border border-[#E5E5E8] bg-[#F8F8F9] py-6 sm:py-7"
      >
        <div className="flex items-center gap-2 px-6 sm:px-8">
          <Award className="h-3.5 w-3.5 text-[#080505]" aria-hidden="true" />
          <p className="eyebrow eyebrow-light">
            Accreditations &amp; Recognitions
          </p>
        </div>

        <div className="relative mt-5 overflow-hidden">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#F8F8F9] to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#F8F8F9] to-transparent"
            aria-hidden="true"
          />
          <div className="flex w-max animate-marquee items-center gap-10 pr-10">
            {[...ACCREDITATIONS, ...ACCREDITATIONS].map((item, index) => (
              <div
                key={`${item.label}-${index}`}
                className="flex flex-shrink-0 flex-col items-center gap-2.5"
              >
                <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border border-[#E5E5E8] bg-white p-2 sm:h-[4.5rem] sm:w-[4.5rem]">
                  <img
                    loading="lazy"
                    src={item.image}
                    alt={item.label}
                    className="h-full w-full object-contain"
                  />
                </div>
                <span className="max-w-[8rem] text-center text-[11px] font-medium leading-tight text-[#4F4C53]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default About;
