import { ArrowRight, Building2, CalendarClock, Sparkles } from 'lucide-react';
import Reveal from './Reveal';
import { asset, btnGhostLight, btnPrimary, container } from '../lib/ui';

const highlights = [
  { label: 'Professional Cleaning', icon: Sparkles },
  { label: 'Flexible Cleaning Solutions', icon: CalendarClock },
  { label: 'Residential & Commercial Services', icon: Building2 },
];

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-forest-950 pb-14 pt-28 sm:pb-20 sm:pt-32 lg:min-h-[94vh] lg:pt-36"
    >
      <img
        src={asset('/images/hero.webp')}
        alt="Bright, freshly cleaned modern open-plan living room and kitchen with natural light"
        width={2000}
        height={1125}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/95 via-forest-950/80 to-forest-900/30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-44 bg-gradient-to-t from-forest-950/75 to-transparent"
      />

      <div className={container}>
        <div className="max-w-3xl">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-fresh-100 backdrop-blur-sm">
              <Sparkles className="h-4 w-4 text-fresh-300" aria-hidden="true" />
              Professional cleaning across London
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1
              id="hero-heading"
              className="mt-6 text-[2.6rem] font-semibold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
              A Fresher Space.
              <br />
              <span className="text-fresh-300">A Better Feeling.</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">
              Enjoy a cleaner, fresher and more welcoming environment with professional cleaning
              services designed around your home and business.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#contact" className={btnPrimary}>
                Get a Free Quote
                <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
              </a>
              <a href="#services" className={btnGhostLight}>
                Explore Our Services
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={320}>
          <ul className="mt-12 grid max-w-4xl gap-3 sm:mt-14 sm:grid-cols-3" aria-label="Service highlights">
            {highlights.map((item) => (
              <li
                key={item.label}
                className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3.5 backdrop-blur-md"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-fresh-400/20 text-fresh-300">
                  <item.icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <span className="text-sm font-medium text-white sm:text-[0.95rem]">{item.label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
