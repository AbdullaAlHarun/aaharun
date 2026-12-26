import Contact from "@/components/Contact";
import DigitalBusiness from "@/components/DigitalBusiness";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Work from "@/components/Work";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Hero />
      <main id="main">
        <DigitalBusiness />
        <Work />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
