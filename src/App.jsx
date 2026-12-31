import { Suspense, lazy, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

const Events = lazy(() => import("./components/Events"));
const Schedule = lazy(() => import("./components/Schedule"));
const About = lazy(() => import("./components/About"));
const Contact = lazy(() => import("./components/Contact"));
const Footer = lazy(() => import("./components/Footer"));

const LoadingPlaceholder = () => (
  <div className="flex min-h-[40vh] items-center justify-center">
    <div className="h-8 w-8 animate-spin rounded-full border-2 border-sky-400 border-t-transparent" />
  </div>
);

function App() {
  useEffect(() => {
    if (window.location.hash === "#rulebook") {
      window.location.hash = "#events";
    }
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-ink">
      {/* Ambient radial glows */}
      <div
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-40 left-1/2 h-[640px] w-[640px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[140px] animate-pulse-glow" />
        <div className="absolute top-1/3 -left-40 h-[520px] w-[520px] rounded-full bg-sky-500/10 blur-[140px] animate-pulse-glow" />
        <div className="absolute bottom-0 right-[-10%] h-[560px] w-[560px] rounded-full bg-indigo-600/15 blur-[150px] animate-pulse-glow" />
        <div className="absolute inset-0 bg-mesh" />
      </div>

      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Suspense fallback={<LoadingPlaceholder />}>
          <Events />
          <Schedule />
          <About />
          <Contact />
          <Footer />
        </Suspense>
      </div>
    </div>
  );
}

export default App;
