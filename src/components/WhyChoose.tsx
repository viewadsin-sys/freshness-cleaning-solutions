import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { features } from '../data/site';
import { container } from '../lib/ui';

export default function WhyChoose() {
  return (
    <section id="why-us" aria-labelledby="why-heading" className="scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28">
      <div className={container}>
        <SectionHeading
          id="why-heading"
          eyebrow="Why Choose Us"
          title="The Freshness Difference."
          description="A thoughtful approach to cleaning, shaped around your space, your schedule and the results you want to see."
          align="center"
        />

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <li key={feature.title}>
              <Reveal delay={(index % 3) * 90} className="h-full">
                <article className="group h-full rounded-3xl border border-forest-900/5 bg-cream p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-fresh-200 hover:bg-white hover:shadow-[0_24px_50px_-28px_rgba(10,32,24,0.4)]">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-fresh-600 shadow-sm transition-colors duration-300 group-hover:bg-fresh-500 group-hover:text-forest-950">
                    <feature.icon className="h-5.5 w-5.5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-forest-950">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-[0.95rem] leading-relaxed text-forest-900/70">
                    {feature.description}
                  </p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
