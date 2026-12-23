import { useCallback, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Airbnb from './components/Airbnb';
import WhyChoose from './components/WhyChoose';
import HowItWorks from './components/HowItWorks';
import Reviews from './components/Reviews';
import ServiceAreas from './components/ServiceAreas';
import CtaSection from './components/CtaSection';
import Contact, { type EnquiryRequest } from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [enquiry, setEnquiry] = useState<EnquiryRequest>({ service: '', nonce: 0 });

  const handleEnquire = useCallback((service: string) => {
    setEnquiry((previous) => ({ service, nonce: previous.nonce + 1 }));

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }, 40);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-forest-900 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Services onEnquire={handleEnquire} />
        <Airbnb onEnquire={handleEnquire} />
        <WhyChoose />
        <HowItWorks />
        <Reviews />
        <ServiceAreas />
        <CtaSection />
        <Contact requestedService={enquiry} />
      </main>
      <Footer />
    </>
  );
}
