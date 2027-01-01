import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "../data/site";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      // Scroll-spy: the last section whose top has crossed the probe line.
      const probe = window.innerHeight * 0.35;
      let current = "home";
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.getBoundingClientRect().top <= probe) current = link.id;
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-[#080505]/90 backdrop-blur-md transition-colors duration-300 ${
        scrolled ? "border-b border-[#2F3340]" : "border-b border-transparent"
      }`}
    >
      <a
        href="#events"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#2D6BFF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <nav
        aria-label="Primary"
        className="shell flex h-16 items-center justify-between gap-4 sm:h-[72px]"
      >
        {/* Brand lockup — college mark + symposium wordmark, undistorted */}
        <a
          href="#home"
          className="flex shrink-0 items-center gap-3"
          aria-label={`${SITE.name} home`}
        >
          <img
            src="/kiot-header.png"
            alt="Knowledge Institute of Technology"
            width="245"
            height="64"
            className="h-8 w-auto object-contain sm:h-9"
          />
          <span
            className="hidden h-6 w-px bg-[#2F3340] sm:block"
            aria-hidden="true"
          />
          <span className="hidden font-display text-sm font-bold tracking-[0.16em] text-white sm:block">
            ARIVOLI<span className="text-[#2D6BFF]">&rsquo;27</span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive ? "text-white" : "text-[#A6A5AA] hover:text-white"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    className="absolute inset-x-3.5 -bottom-px h-[2px] rounded-full bg-[#2D6BFF]"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={SITE.registerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary hidden !px-5 !py-2.5 !text-xs md:inline-flex"
          >
            REGISTER
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#2F3340] bg-[#131316] text-white transition-colors hover:border-[#6E7687] md:hidden"
          >
            {isOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile panel — drops from the bar and stays on the dark canvas */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="border-t border-[#2F3340] bg-[#080505] px-5 pb-6 pt-3 md:hidden"
          >
            <div className="grid gap-1">
              {NAV_LINKS.map((link, i) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    aria-current={isActive ? "true" : undefined}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-base font-medium transition-colors ${
                      isActive
                        ? "border-[#2F3340] bg-[#131316] text-white"
                        : "border-transparent text-[#A6A5AA] hover:text-white"
                    }`}
                  >
                    {link.label}
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#6E7687]">
                      0{i + 1}
                    </span>
                  </a>
                );
              })}
            </div>
            <a
              href={SITE.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="btn-primary mt-4 w-full"
            >
              REGISTER NOW
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
