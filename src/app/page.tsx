import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Vision from "@/components/Vision";
import Residences from "@/components/Residences";
import LightStudy from "@/components/LightStudy";
import Location from "@/components/Location";
import Inquiry from "@/components/Inquiry";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 bg-navy px-4 py-3 text-linen focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <div className="sticky top-0 z-40">
        <Nav />
      </div>
      <main id="main">
        <Hero />
        <Vision />
        <Residences />
        <LightStudy />
        <Location />
        <Inquiry />
      </main>
      <Footer />
    </>
  );
}
