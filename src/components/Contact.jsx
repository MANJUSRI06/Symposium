import { MapPin, Phone, Mail } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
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

const Contact = () => (
  <SectionWrapper id="contact">
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className="section-kicker">Get In Touch</p>
      <h2 className="mt-3 font-display text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
        Contact <span className="text-gradient">Us</span>
      </h2>
      <p className="mt-4 text-slate-400">
        Questions about events, registration or the venue? Reach out to our
        student coordinators.
      </p>
    </div>

    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* Contact info */}
      <div className="glass-card p-7 sm:p-8">
        <h3 className="font-display text-lg font-bold text-white">
          Contact Information
        </h3>

        <div className="mt-6 space-y-6">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-sky-400/10 text-sky-400">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-100">Visit Us</h4>
              <p className="mt-1 text-sm leading-relaxed text-slate-400">
                Knowledge Institute of Technology,
                <br />
                KIOT Campus, Kakapalayam (PO),
                <br />
                Salem - 637 504.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-indigo-400/10 text-indigo-400">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-100">
                Call Us — Student Coordinators
              </h4>
              <div className="mt-2 space-y-1.5">
                {COORDINATORS.map((c) => (
                  <a
                    key={c.phone}
                    href={`tel:${c.phone}`}
                    className="flex items-baseline gap-2 text-sm text-slate-200 transition-colors hover:text-sky-300"
                  >
                    <span className="font-semibold">{c.phone}</span>
                    <span className="text-slate-500">— {c.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-sky-400/10 text-sky-400">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-100">Email Us</h4>
              <a
                href={`mailto:${SITE.email}`}
                className="mt-1 block text-sm text-slate-400 transition-colors hover:text-sky-300"
              >
                {SITE.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Map */}
      <a
        href={MAPS_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="glass-card glass-card-hover block min-h-[320px] overflow-hidden p-2"
        aria-label="Open KIOT location in Google Maps"
      >
        <iframe
          title="KIOT Salem location map"
          src={MAPS_EMBED}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          className="h-full min-h-[304px] w-full rounded-xl"
        />
      </a>
    </div>
  </SectionWrapper>
);

export default Contact;