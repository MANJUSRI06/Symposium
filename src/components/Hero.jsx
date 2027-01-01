import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { createPortal } from "react-dom";
import {
  ArrowDown,
  ArrowUpRight,
  Volume2,
  VolumeX,
} from "lucide-react";

const TARGET_DATE = new Date("2027-01-21T09:00:00+05:30").getTime();

const getRemaining = (target) => {
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  };
};

const pad = (value) => String(value).padStart(2, "0");
const EASE = [0.16, 1, 0.3, 1];

const Hero = () => {
  const heroRef = useRef(null);
  const audioRef = useRef(null);
  const clapContextRef = useRef(null);
  const startPlaybackRef = useRef(null);
  const enteredSiteRef = useRef(false);
  const entryTimerRef = useRef(null);
  const [isMusicEnabled, setIsMusicEnabled] = useState(true);
  const [musicRetry, setMusicRetry] = useState(0);
  const [musicState, setMusicState] = useState("paused");
  const [entryStage, setEntryStage] = useState("waiting");
  const [timeLeft, setTimeLeft] = useState(() => getRemaining(TARGET_DATE));

  const playEntryClap = () => {
    const AudioContextConstructor =
      window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) return;

    try {
      const context =
        clapContextRef.current ||
        (clapContextRef.current = new AudioContextConstructor());
      void context
        .resume()
        .then(() => {
          const sampleRate = context.sampleRate;
          const duration = 0.2;
          const buffer = context.createBuffer(
            1,
            Math.ceil(sampleRate * duration),
            sampleRate,
          );
          const samples = buffer.getChannelData(0);
          const bursts = [0, 0.024, 0.052];
          const strengths = [1, 0.55, 0.3];

          for (let i = 0; i < samples.length; i += 1) {
            const time = i / sampleRate;
            let envelope = 0;
            for (let burst = 0; burst < bursts.length; burst += 1) {
              const elapsed = time - bursts[burst];
              if (elapsed >= 0) {
                envelope += strengths[burst] * Math.exp(-elapsed * 85);
              }
            }
            samples[i] = (Math.random() * 2 - 1) * envelope;
          }

          const source = context.createBufferSource();
          const highPass = context.createBiquadFilter();
          const lowPass = context.createBiquadFilter();
          const gain = context.createGain();
          source.buffer = buffer;
          highPass.type = "highpass";
          highPass.frequency.value = 650;
          lowPass.type = "lowpass";
          lowPass.frequency.value = 7000;
          gain.gain.value = 0.28;
          source.connect(highPass);
          highPass.connect(lowPass);
          lowPass.connect(gain);
          gain.connect(context.destination);
          source.start();
        })
        .catch((error) => {
          console.error("Unable to play the entry clap sound.", error);
        });
    } catch (error) {
      console.error("Unable to create the entry clap sound.", error);
    }
  };

  const enterSite = () => {
    if (enteredSiteRef.current) return;

    enteredSiteRef.current = true;
    setEntryStage("activated");
    playEntryClap();
    void startPlaybackRef.current?.();
    entryTimerRef.current = window.setTimeout(() => {
      setEntryStage("revealing");
      entryTimerRef.current = window.setTimeout(
        () => setEntryStage("entered"),
        200,
      );
    }, 300);
  };

  useEffect(() => {
    return () => window.clearTimeout(entryTimerRef.current);
  }, []);

  useEffect(() => {
    if (entryStage === "entered") return;

    const appRoot = document.getElementById("root");
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    appRoot?.setAttribute("inert", "");
    return () => {
      document.body.style.overflow = previousOverflow;
      appRoot?.removeAttribute("inert");
    };
  }, [entryStage === "entered"]);

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getRemaining(TARGET_DATE)), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    const audio = audioRef.current;
    if (!hero || !audio) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        audio.volume = entry.isIntersecting ? 0.1 : 0.03;
      },
      { threshold: 0.15 },
    );

    const bounds = hero.getBoundingClientRect();
    audio.volume =
      bounds.bottom > 0 && bounds.top < window.innerHeight ? 0.1 : 0.03;
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!isMusicEnabled) {
      audio.pause();
      return;
    }

    let cancelled = false;
    let playbackBlocked = false;
    const startPlayback = async () => {
      try {
        await audio.play();
        if (cancelled) {
          audio.pause();
          return;
        }
        playbackBlocked = false;
        setMusicState("playing");
      } catch (error) {
        if (cancelled) return;
        if (error instanceof DOMException && error.name === "NotAllowedError") {
          playbackBlocked = true;
          setMusicState("blocked");
          return;
        }
        console.error("Unable to play the hero background music.", error);
        setMusicState("error");
      }
    };

    const retryAfterInteraction = (event) => {
      if (!playbackBlocked) return;
      playbackBlocked = false;
      void startPlayback();
    };
    startPlaybackRef.current = startPlayback;
    document.addEventListener("pointerdown", retryAfterInteraction);
    document.addEventListener("keydown", retryAfterInteraction);
    if (enteredSiteRef.current) void startPlayback();
    return () => {
      cancelled = true;
      if (startPlaybackRef.current === startPlayback) {
        startPlaybackRef.current = null;
      }
      document.removeEventListener("pointerdown", retryAfterInteraction);
      document.removeEventListener("keydown", retryAfterInteraction);
      audio.pause();
    };
  }, [isMusicEnabled, musicRetry]);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative isolate flex min-h-screen w-full max-w-full flex-col justify-center overflow-hidden bg-[#0c0d10] py-20 sm:py-28"
      aria-labelledby="hero-title"
    >
      <audio
        ref={audioRef}
        src="/arivoli.mpeg"
        loop
        preload="auto"
        aria-hidden="true"
      />

      {entryStage !== "entered" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Enter ARIVOLI'27"
            aria-hidden={entryStage === "revealing"}
            className={`fixed inset-0 z-[9999] flex items-center justify-center bg-[#080505] transition-opacity duration-200 ${
              entryStage === "revealing"
                ? "pointer-events-none opacity-0"
                : "opacity-100"
            }`}
          >
            <div className="flex flex-col items-center">
              <motion.button
                type="button"
                onClick={enterSite}
                disabled={entryStage !== "waiting"}
                autoFocus
                aria-label="Clap to enter ARIVOLI'27"
                className="rounded-full border border-white/15 bg-white/[0.03] p-8 text-white shadow-[0_0_60px_rgba(45,107,255,0.12)] transition-colors hover:border-[#2D6BFF]/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D6BFF] disabled:cursor-default"
                whileHover={entryStage === "waiting" ? { scale: 1.06 } : undefined}
                whileTap={entryStage === "waiting" ? { scale: 0.94 } : undefined}
              >
                <motion.span
                  animate={
                    entryStage === "waiting"
                      ? { y: [0, -4, 0] }
                      : { y: 0, scale: 1.08 }
                  }
                  transition={{
                    duration: entryStage === "waiting" ? 1.4 : 0.2,
                    repeat: entryStage === "waiting" ? Infinity : 0,
                    ease: "easeInOut",
                  }}
                  className="block"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 32 32"
                    className={`h-16 w-16 transition-[color,fill] duration-300 ${
                      entryStage === "waiting" ? "text-white" : "text-[#2D6BFF]"
                    }`}
                  >
                    <path
                      d="M8 16V7a2 2 0 0 1 4 0v9V5a2 2 0 0 1 4 0v11V4a2 2 0 0 1 4 0v12V7a2 2 0 0 1 4 0v11a8 8 0 0 1-8 8h-2.5a8 8 0 0 1-6.1-2.8l-4-4.6a2.2 2.2 0 0 1 3.3-2.9L8 19z"
                      fill={entryStage === "waiting" ? "none" : "currentColor"}
                      stroke="currentColor"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                    />
                  </svg>
                </motion.span>
              </motion.button>
              {entryStage === "waiting" && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.15 }}
                  className="mt-5 font-mono text-xs font-medium uppercase tracking-[0.28em] text-white"
                >
                  Tap it
                </motion.p>
              )}
            </div>
          </div>,
          document.body,
        )}

      <style>{`
        @keyframes arivoliSpotlight {
          0%, 68%, 100% {
            background-position: 0% 50%;
            transform: scale(1);
          }
          78% {
            background-position: 100% 50%;
            transform: scale(1.02);
          }
          88% {
            background-position: 0% 50%;
            transform: scale(1);
          }
        }

        .arivoli-cinema-word {
          font-family: 'Archivo Black', sans-serif;
          background: linear-gradient(110deg, #2D6BFF 0%, #5689FF 42%, #ffffff 50%, #5689FF 58%, #2D6BFF 100%);
          background-size: 250% 100%;
          background-position: 0% 50%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: arivoliSpotlight 4s ease-in-out infinite;
        }

        .center-script-overlay {
          font-family: 'Allura', 'Brush Script MT', cursive;
        }
      `}</style>

      {/* Clean Background Image — No Gradients */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <img
          src="/stage2.webp"
          alt="Knowledge Institute of Technology Campus"
          className="h-full w-full object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-[#0c0d10]/60" />
      </div>

      {/* Exact Reference Film Title Layout */}
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-5 text-center">
        {/* Top Hardcoded Line */}
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.3em] text-white/90 sm:text-xs">
          JAN 21 &bull; KIOT
        </p>

        {/* Center Massive Block "ARIVOLI'27" with a compact signature above it */}
        <div className="relative my-5 flex w-full justify-center select-none sm:my-8">
          <div className="flex w-fit max-w-full flex-col items-end">
            <span
              aria-hidden="true"
              className="center-script-overlay relative z-10 -mb-2 w-[60%] rotate-[-5deg] whitespace-nowrap text-right text-[clamp(1.125rem,5vw,1.5rem)] font-normal leading-none text-white/90 sm:text-[clamp(1.5rem,3.2vw,2.75rem)]"
            >
              Where Ideas Ignite
            </span>
            <h1
              id="hero-title"
              className="arivoli-cinema-word max-w-full whitespace-nowrap text-[clamp(2.5rem,14vw,10.5rem)] font-black uppercase leading-[0.88] tracking-[-0.02em] sm:text-[clamp(4rem,12vw,10.5rem)]"
            >
              ARIVOLI'27
            </h1>
          </div>
        </div>

        {/* Thin Crisp White Horizontal Divider Rule */}
        <div className="mt-2 h-px w-full max-w-[280px] bg-white/60 sm:mt-4 sm:max-w-3xl" />

        {/* Hardcoded Credits-Style Description */}
        <p className="mt-4 max-w-md text-[11px] leading-relaxed tracking-wide text-white/95 sm:mt-5 sm:max-w-2xl sm:text-xs">
          National Level Technical Symposium &mdash; Hosted by CSE, IT, CSBS
          &amp; AI&amp;DS at Knowledge Institute of Technology (KIOT),
          Kakapalayam, Salem.
        </p>

        {/* Inline Live Countdown & Hardcoded Stats */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white sm:mt-5 sm:gap-x-6 sm:text-xs">
          <span className="max-w-full text-center font-semibold leading-relaxed text-[#F4C969] drop-shadow-[0_0_10px_rgba(244,201,105,0.35)]">
            {timeLeft.days > 0 && (
              <>
                {pad(timeLeft.days)} Day :{" "}
              </>
            )}
            {pad(timeLeft.hours)} Hour : {pad(timeLeft.minutes)} Minute :{" "}
            {pad(timeLeft.seconds)} Second
          </span>
          <span className="text-[#2D6BFF]">|</span>
          <span className="text-white/85">13 EVENTS &amp; WORKSHOPS</span>
        </div>

        {/* Hardcoded Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mt-7 flex w-full max-w-[280px] flex-col items-center justify-center gap-2.5 sm:mt-9 sm:max-w-none sm:flex-row sm:gap-3"
        >
          <a
            href="https://forms.gle/93B2gCwQx7P7Qi9Z7"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full justify-center !py-3.5 !text-xs sm:w-auto sm:!px-9 sm:!py-4 sm:!text-sm"
          >
            REGISTER NOW
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="#events"
            className="btn-ghost-dark w-full justify-center !py-3.5 !text-xs sm:w-auto sm:!px-9 sm:!py-4 sm:!text-sm"
          >
            EXPLORE EVENTS
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>

        {(musicState === "playing" ||
          !isMusicEnabled ||
          musicState === "error") && (
          <button
            type="button"
            onClick={() => {
              if (musicState === "playing") {
                setIsMusicEnabled(false);
                setMusicState("paused");
              } else {
                setIsMusicEnabled(true);
                setMusicRetry((retry) => retry + 1);
              }
            }}
            aria-pressed={musicState === "playing"}
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-black/20 px-4 py-2 text-xs font-medium text-white/85 transition-colors hover:border-white/60 hover:text-white sm:px-2.5 sm:py-1 sm:text-[10px]"
          >
            {musicState === "playing" ? (
              <Volume2 className="h-3.5 w-3.5 sm:h-3 sm:w-3" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 sm:h-3 sm:w-3" aria-hidden="true" />
            )}
            {musicState === "playing"
              ? "Pause music"
              : isMusicEnabled
                ? "Retry music"
                : "Resume music"}
          </button>
        )}
      </div>
    </section>
  );
};

export default Hero;
