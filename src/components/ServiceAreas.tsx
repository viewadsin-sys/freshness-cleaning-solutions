import { ArrowRight, MapPin } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { coverageAreas } from '../data/site';
import { btnDark, container } from '../lib/ui';

export default function ServiceAreas() {
  return (
    <section id="locations" aria-labelledby="locations-heading" className="scroll-mt-24 bg-cream py-20 sm:py-24 lg:py-28">
      <div className={container}>
        <SectionHeading
          id="locations-heading"
          eyebrow="Our Locations"
          title="Cleaning Services Across London"
          description="Freshness Cleaning Solutions is a London cleaning company. We provide domestic and commercial cleaning across the city, and our Airbnb cleaning team works across London."
          align="center"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between rounded-3xl bg-forest-950 p-8 text-white">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-sm font-medium text-fresh-300">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  Published service area
                </span>
                <p className="mt-6 text-4xl font-semibold tracking-tight">London</p>
                <p className="mt-3 leading-relaxed text-white/70">
                  Our published service area is London. We clean homes, offices and short-term
                  rental properties across the city.
                </p>
              </div>
              <div className="mt-8 rounded-2xl border border-white/15 bg-white/5 p-4 text-sm leading-relaxed text-white/75">
                <p className="font-semibold text-white">Not sure if we cover your postcode?</p>
                <p className="mt-1">Send it to us and we will confirm availability before you book.</p>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {coverageAreas.map((area, index) => (
              <Reveal key={area.title} delay={(index % 2) * 80} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-forest-900/5 bg-white p-5 shadow-[0_2px_20px_-14px_rgba(10,32,24,0.3)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(10,32,24,0.4)]">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-fresh-100 text-forest-800">
                      <area.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-cream px-3 py-1 text-xs font-semibold text-forest-800">
                      <MapPin className="h-3.5 w-3.5 text-fresh-600" aria-hidden="true" />
                      London
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-forest-950">{area.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-forest-900/65">{area.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={120} className="mt-10 flex justify-center">
          <a href="#contact" className={btnDark}>
            Check Availability in Your Area
            <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
