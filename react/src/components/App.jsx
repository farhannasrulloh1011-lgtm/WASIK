import { BrandSprite } from "./BrandMark";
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

export default function App() {
  const platform = usePlatform();
  const { scrolled, showTop, active } = useScrollState();
  useReveal();

  return (
    <>
      {/* Latar ombak: pola menempuh rute tertutup; mask statis = garis pantai */}
      <div className="bg-ocean" aria-hidden="true">
        <div className="bg-ocean-mover" />
      </div>

      <BrandSprite />

      <SiteHeader scrolled={scrolled} active={active} />

      <main>
        <Hero platform={platform} />
        <Features />
        <About />
        <Download platform={platform} />
        <Contact />
      </main>

      <SiteFooter />
      <BackToTop show={showTop} />
    </>
  );
}
