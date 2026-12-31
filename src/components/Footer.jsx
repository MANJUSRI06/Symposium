import { ArrowUpRight, Heart, Linkedin, Mail, MapPin } from "lucide-react";
import { NAV_LINKS, SITE } from "../data/site";

const Footer = () => (
  <footer className="relative overflow-hidden border-t border-sky-400/15 pb-8 pt-16">
    <div className="pointer-events-none absolute left-1/2 top-0 h-px w-full -translate-x-1/2 bg-gradient-to-r from-transparent via-sky-400/60 to-transparent" />
    <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-blue-600/10 blur-[100px]" />

    <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-12 grid grid-cols-1 gap-10 text-center md:grid-cols-3 md:text-left">
        {/* Brand */}
        <div className="space-y-4">
          <div className="flex items-center justify-center gap-3 md:justify-start">
            <img
              src="/kiot-logo.png"
              alt="Knowledge Institute of Technology logo"
              className="h-12 w-auto object-contain"
            />
            <div>
              <div className="font-display text-xl font-bold tracking-wider text-white">
                ARIVOLI<span className="text-sky-400">'26</span>
              </div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-slate-500">
                Jan 21, 2027 · KIOT Salem
              </div>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">
            A National Level Technical Symposium hosted by the Departments of
            CSE, IT, CSBS, AND and AI&amp;DS. Unleash your potential in the era
            of the technical world.
          </p>
          <div className="flex justify-center gap-3 pt-1 md:justify-start">
            <a
              href="https://www.linkedin.com/school/infokiot/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="KIOT on LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/20 bg-white/[0.04] text-slate-300 transition-colors hover:border-sky-400/60 hover:text-sky-300"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href={SITE.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Register for ARIVOLI'26"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/20 bg-white/[0.04] text-slate-300 transition-colors hover:border-sky-400/60 hover:text-sky-300"
            >
              <ArrowUpRight className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="mb-5 font-display text-sm font-bold uppercase tracking-[0.2em] text-white">
            Quick Links
          </h3>
          <ul className="space-y-2.5">
            {NAV_LINKS.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className="group inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-sky-300"
                >
                  <span className="h-1 w-1 rounded-full bg-sky-400/50 transition-all group-hover:w-2 group-hover:bg-sky-400" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 font-display text-sm font-bold uppercase tracking-[0.2em] text-white">
            Contact Us
          </h3>
          <ul className="space-y-4">
            <li className="flex items-start justify-center gap-3 md:justify-start">
              <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-sky-400" />
              <span className="text-sm text-slate-400">
                Knowledge Institute of Technology,
                <br />
                Kakapalayam (PO), Salem - 637 504.
              </span>
            </li>
            <li className="flex items-center justify-center gap-3 md:justify-start">
              <Mail className="h-5 w-5 flex-shrink-0 text-sky-400" />
              <a
                href={`mailto:${SITE.email}`}
                className="text-sm text-slate-400 transition-colors hover:text-sky-300"
              >
                {SITE.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-xs text-slate-500 md:flex-row">
        <p>© 2026 ARIVOLI. All rights reserved.</p>
        <p className="flex items-center">
          Designed with{" "}
          <Heart className="mx-1 inline h-3.5 w-3.5 text-sky-400" /> by
          <span className="ml-1 font-display font-bold text-sky-400">KIOT</span>
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
