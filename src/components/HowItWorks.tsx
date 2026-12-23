import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { steps } from '../data/site';
import { container } from '../lib/ui';

export default function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-heading" className="scroll-mt-24 bg-cream py-20 sm:py-24 lg:py-28">
      <div className={container}>
        <SectionHeading
          id="how-heading"
          eyebrow="Simple Process"
          title="How It Works"
          description="Arranging your clean is straightforward. Tell us what you need, receive your quote and enjoy the results."
          align="center"
        />

        <ol className="mt-14 grid gap-6 lg:grid-cols-3 lg:gap-8">
          {steps.map((step, index) => (
            <li key={step.number}>
              <Reveal delay={index * 110} className="h-full">
                <article className="relative flex h-full flex-col rounded-3xl border border-forest-900/5 bg-white p-8 shadow-[0_2px_20px_-12px_rgba(10,32,24,0.25)]">
                  <div className="flex items-center justify-between">
                    <span className="text-5xl font-semibold tracking-tight text-fresh-500/90">
                      {step.number}
                    </span>
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-fresh-100 text-forest-800">
                      <step.icon className="h-5.5 w-5.5" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight text-forest-950">
                    {step.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-forest-900/70">{step.description}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
