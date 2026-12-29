import { useEffect, useState, useCallback } from "react";
import Lenis from "lenis";
import { LanguageProvider } from "@/context/LanguageContext";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import BotanicalDivider from "@/components/BotanicalDivider";
import Comparison from "@/components/Comparison";
import Journey from "@/components/Journey";
import DurationGuide from "@/components/DurationGuide";
import IntakeForm from "@/components/IntakeForm";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

function App() {
  const [durationPrefill, setDurationPrefill] = useState(null);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    window.__lenis = lenis;
    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  const requestReference = useCallback((pref) => {
    setDurationPrefill(pref);
    const el = document.getElementById("intake-form");
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -70, duration: 1.4 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <LanguageProvider>
      <div className="relative min-h-screen overflow-x-clip bg-ivory">
        <div className="grain-overlay" aria-hidden="true" />
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <Comparison />
          <BotanicalDivider />
          <Journey />
          <DurationGuide onRequestReference={requestReference} />
          <IntakeForm prefill={durationPrefill} />
          <BotanicalDivider />
          <Testimonials />
          <Faq />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
