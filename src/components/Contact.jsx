import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "../data/site";

const COORDINATORS = [
  { name: "Praveen Kumar", phone: "6383372670" },
  { name: "Dhivya Shree", phone: "9361093737" },
  { name: "Rajvenkadam", phone: "9629798166" },
  { name: "Poovarasan", phone: "6374010855" },
];

const MAPS_LINK =
  "https://www.google.com/maps/place/Knowledge+Institute+of+Technology+(KIOT)/@11.554069,78.0190263,17z";
const MAPS_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3907.361006857106!2d78.01660137536349!3d11.556285243657356!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3babe40754d8480f%3A0x4bf024dfe3e621ec!2sKnowledge%20Institute%20of%20Technology%20(KIOT)!5e0!3m2!1sen!2sin!4v1706625800000!5m2!1sen!2sin";

const EASE = [0.22, 1, 0.36, 1];

const Contact = () => (
  <section
    id="contact"
    className="relative scroll-mt-20 overflow-hidden bg-[#080505] py-20 sm:py-28"
    aria-labelledby="contact-title"
  >
    <div className="shell">
      <div className="max-w-2xl">
        <p className="eyebrow eyebrow-dark">04 — Get In Touch</p>
        <h2
          id="contact-title"
          className="mt-4 font-display text-4xl font-bold leading-[0.95] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl"
        >
          Contact <span className="text-[#2D6BFF]">Us</span>
        </h2>
        <p className="mt-5 text-base leading-relaxed text-[#A6A5AA]">
          Questions about events, registration or the venue? Reach out to our
          student coordinators.
        </p>
      </div>

      <div className="mt-10 h-px w-full bg-[#2F3340]" />

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8">
        {/* Left: directory */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="flex flex-col gap-4"
        >
          <div className="rounded-2xl border border-[#2F3340] bg-[#131316] p-6">
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#2F3340] bg-[#080505] text-[#2D6BFF]">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="eyebrow eyebrow-dark">Visit Us</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F5F4F4]">
                  Knowledge Institute of Technology,
                  <br />
                  KIOT Campus, Kakapalayam (PO),
                  <br />
                  Salem - 637 504.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#2F3340] bg-[#131316] p-6">
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#2F3340] bg-[#080505] text-[#2D6BFF]">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="eyebrow eyebrow-dark">Student Coordinators</h3>
                <div className="mt-3">
                  {COORDINATORS.map((c) => (
                    <a
                      key={c.phone}
                      href={`tel:${c.phone}`}
                      className="group flex items-baseline justify-between gap-4 border-b border-[#2F3340] py-3 text-sm last:border-b-0"
                    >
                      <span className="text-[#A6A5AA] transition-colors group-hover:text-white">
                        {c.name}
                      </span>
                      <span className="font-mono text-[13px] font-medium tracking-wide text-[#F5F4F4] transition-colors group-hover:text-[#2D6BFF]">
                        {c.phone}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#2F3340] bg-[#131316] p-6">
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#2F3340] bg-[#080505] text-[#2D6BFF]">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="eyebrow eyebrow-dark">Email Us</h3>
                <a
                  href={`mailto:${SITE.email}`}
                  className="mt-3 block break-all font-mono text-sm text-[#F5F4F4] transition-colors hover:text-[#2D6BFF]"
                >
                  {SITE.email}
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: map viewport */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
          className="relative"
        >
          <a
            href={MAPS_LINK}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open KIOT location in Google Maps"
            className="flex h-full min-h-[340px] overflow-hidden rounded-2xl border border-[#2F3340] bg-[#131316] p-1.5 transition-colors hover:border-[#6E7687]"
          >
            <iframe
              title="KIOT Salem location map"
              src={MAPS_EMBED}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              className="h-full min-h-[328px] w-full rounded-[0.9rem]"
            />
          </a>
          <span
            className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-[#2F3340] bg-[#080505] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F4F4]"
            aria-hidden="true"
          >
            Open Maps
            <ArrowUpRight className="h-3 w-3 text-[#2D6BFF]" />
          </span>
        </motion.div>
      </div>
    </div>
  </section>
);

export default Contact;
