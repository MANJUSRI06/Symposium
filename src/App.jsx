import { Suspense, lazy } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BackdropFX from "./components/BackdropFX";

const Events = lazy(() => import("./components/Events"));
const Schedule = lazy(() => import("./components/Schedule"));
const About = lazy(() => import("./components/About"));
const Contact = lazy(() => import("./components/Contact"));
const Footer = lazy(() => import("./components/Footer"));

const LoadingPlaceholder = () => (
  <div className="flex min-h-[40vh] items-center justify-center bg-white">
    <div
      className="h-8 w-8 animate-spin rounded-full border-2 border-[#2D6BFF] border-t-transparent"
      role="status"
      aria-label="Loading section"
    />
  </div>
);

function App() {
  const stopMusic = () => {
    window.dispatchEvent(new Event("arivoli:stop-music"));
  };

  const pauseMusic = () => {
    window.dispatchEvent(new Event("arivoli:pause-music"));
  };

  const resumeMusic = () => {
    window.dispatchEvent(new Event("arivoli:resume-music"));
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden font-sans text-[#A6A5AA] antialiased">
      {/* Solid dark canvas behind everything */}
      <div className="fixed inset-0 -z-10 bg-[#080505]" aria-hidden="true" />
      <BackdropFX />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <Suspense fallback={<LoadingPlaceholder />}>
            <Events
              onStopMusic={stopMusic}
              onPauseMusic={pauseMusic}
              onResumeMusic={resumeMusic}
            />
            <Schedule />
            <About />
            <Contact />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </div>
  );
}

export default App;
