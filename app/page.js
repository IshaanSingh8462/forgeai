import SmoothScroll from "../components/SmoothScroll";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Tracks from "../components/Tracks";
import Schedule from "../components/Schedule";
import Prizes from "../components/Prizes";
import Sponsors from "../components/Sponsors";
import FAQ, { faqSchema } from "../components/FAQ";
import Founders from "../components/Founders";
import PastEvent from "../components/PastEvent";
import Footer from "../components/Footer";
import { FaqJsonLd } from "../components/StructuredData";

export default function Home() {
  return (
    <SmoothScroll>
      {/* FAQPage schema mirrors the visible FAQ section content 1:1 —
          see components/FAQ.js `faqSchema`. */}
      <FaqJsonLd items={faqSchema} />
      <Navbar />
      <main className="relative">
        <Hero />
        <About />
        <Tracks />
        <Schedule />
        <Prizes />
        <Sponsors />
        <FAQ />
        <Founders />
        <PastEvent />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
