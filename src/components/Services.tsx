import { ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { services } from '../data/site';
import { asset, container } from '../lib/ui';

type ServicesProps = {
  onEnquire: (service: string) => void;
};

export default function Services({ onEnquire }: ServicesProps) {
  return (
    <section id="services" aria-labelledby="services-heading" className="scroll-mt-24 bg-cream py-20 sm:py-24 lg:py-28">
      <div className={container}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <SectionHeading
            id="services-heading"
            eyebrow="Our Services"
            title="Our Cleaning Services"
            description="From regular home cleaning to specialist deep cleans and guest-ready Airbnb turnovers, we offer a full range of residential and commercial cleaning services across London."
          />
          <Reveal delay={120} className="shrink-0 lg:max-w-xs lg:pb-1">
            <p className="text-sm leading-relaxed text-forest-900/60">
              Not sure which service you need? Tell us about your space and we will point you in the
              right direction.
            </p>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <li key={service.id}>
              <Reveal delay={(index % 3) * 90} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-forest-900/5 bg-white shadow-[0_2px_20px_-12px_rgba(10,32,24,0.25)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-24px_rgba(10,32,24,0.45)]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                    <img
                      src={asset(service.image)}
                      alt={service.alt}
                      width={800}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-fresh-100 text-forest-800 transition-colors duration-300 group-hover:bg-forest-900 group-hover:text-fresh-300">
                        <service.icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="text-xl font-semibold tracking-tight text-forest-950">
                        {service.title}
                      </h3>
                    </div>
                    <p className="mt-4 flex-1 text-[0.975rem] leading-relaxed text-forest-900/70">
                      {service.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => onEnquire(service.title)}
                      className="mt-6 inline-flex w-fit items-center gap-1.5 rounded-full py-1 text-sm font-semibold text-forest-900 underline-offset-4 transition-colors hover:text-fresh-700 hover:underline"
                    >
                      Enquire Now
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                      <span className="sr-only"> about {service.title}</span>
                    </button>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
