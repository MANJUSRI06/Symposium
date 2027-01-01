import { ArrowUpRight, Linkedin, Mail, MapPin } from "lucide-react";
import { NAV_LINKS, SITE } from "../data/site";

const Footer = () => (
  <footer className="relative overflow-hidden border-t border-[#2F3340] bg-[#080505] pt-20">
    <div className="shell relative">
      {/* Closing wordmark */}
      <div className="flex flex-col gap-10 border-b border-[#2F3340] pb-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow eyebrow-dark">
            Knowledge Institute of Technology &middot; Salem
          </p>
          <p className="mt-3 font-display text-5xl font-bold leading-none tracking-[-0.04em] text-white sm:text-6xl">
            ARIVOLI<span className="text-[#2D6BFF]">&rsquo;27</span>
          </p>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[#A6A5AA] md:text-right">
          A National Level Technical Symposium hosted by the Departments of CSE,
          IT, CSBS, AND and AI&amp;DS. Unleash your potential in the era of the
          technical world.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-3">
        {/* Quick links */}
        <div>
          <h3 className="eyebrow eyebrow-dark mb-5">Navigate</h3>
          <ul>
            {NAV_LINKS.map((item, i) => (
              <li
                key={item.id}
                className="border-b border-[#2F3340] last:border-b-0"
              >
                <a
                  href={item.href}
                  className="group flex items-center justify-between py-2.5 text-sm text-[#A6A5AA] transition-colors hover:text-white"
                >
                  {item.label}
                  <span className="font-mono text-[10px] tracking-widest text-[#6E7687] group-hover:text-[#2D6BFF]">
                    0{i + 1}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="eyebrow eyebrow-dark mb-5">Reach Us</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[#2D6BFF]"
                aria-hidden="true"
              />
              <span className="text-sm leading-relaxed text-[#A6A5AA]">
                Knowledge Institute of Technology,
                <br />
                Kakapalayam (PO), Salem - 637 504.
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Mail
                className="h-4 w-4 shrink-0 text-[#2D6BFF]"
                aria-hidden="true"
              />
              <a
                href={`mailto:${SITE.email}`}
                className="break-all font-mono text-sm text-[#A6A5AA] transition-colors hover:text-white"
              >
                {SITE.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="eyebrow eyebrow-dark mb-5">Connect</h3>
          <div className="flex gap-3">
            <a
              href="https://www.linkedin.com/school/infokiot/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="KIOT on LinkedIn"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#2F3340] bg-[#131316] text-[#F5F4F4] transition-colors hover:border-[#6E7687]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={SITE.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Register for ${SITE.name}`}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#2F3340] bg-[#131316] text-[#F5F4F4] transition-colors hover:border-[#6E7687]"
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <a
            href={SITE.registerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-5 !px-5 !py-2.5 !text-xs"
          >
            REGISTER NOW
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-3 border-t border-[#2F3340] py-8 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A6A5AA] sm:flex-row">
        <p>&copy; 2027 ARIVOLI &middot; All rights reserved</p>
        <p>
          Designed &amp; built by{" "}
          <span className="font-semibold text-[#2D6BFF]">KIOT</span>
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
