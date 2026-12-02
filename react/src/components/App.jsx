import SiteHeader from "./SiteHeader";
import Hero from "./Hero";
import Features from "./Features";
import About from "./About";
import Download from "./Download";
import Contact from "./Contact";
import SiteFooter from "./SiteFooter";
import BackToTop from "./BackToTop";
import usePlatform from "../hooks/usePlatform";
import useScrollState from "../hooks/useScrollState";
import useReveal from "../hooks/useReveal";
import useRelease from "../hooks/useRelease";
import { useContent, useMode } from "../hooks/useMode";

export default function App() {
  const content = useContent();
  const { mode } = useMode();
  const platform = usePlatform();
  const { scrolled, showTop, active } = useScrollState(content.sectionOrder);

  /* rilis GitHub per mode: ASIC dari repo WASIK, ARB dari repo ARB */
  const { release } = useRelease(content.config);

  /* animasi .reveal dipasang ulang setiap mode berganti (elemen baru) */
  useReveal([mode]);

  return (
    <>
      {/* Latar ombak: pola menempuh rute tertutup; mask statis = garis pantai */}
      <div className="bg-ocean" aria-hidden="true">
        <div className="bg-ocean-mover" />
      </div>

      <SiteHeader scrolled={scrolled} active={active} />

      <main>
        <Hero platform={platform} release={release} />
        <Features />
        <About />
        <Download platform={platform} release={release} />
        <Contact />
      </main>

      <SiteFooter />
      <BackToTop show={showTop} />
    </>
  );
}
