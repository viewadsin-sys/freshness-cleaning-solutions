import { ArrowRight, Check } from 'lucide-react';
import Reveal from './Reveal';
import { asset, btnDark, container } from '../lib/ui';

const highlights = [
  'Professional cleaning services',
  'Attention to detail',
  'A customer-focused approach',
  'Residential and commercial cleaning solutions',
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28">
      <div className={`${container} grid items-center gap-12 lg:grid-cols-2 lg:gap-16`}>
        <Reveal className="relative pb-12 lg:pb-0">
          <div
            aria-hidden="true"
            className="absolute -left-4 -top-4 hidden h-28 w-28 rounded-3xl bg-fresh-100 sm:block"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-5 -right-3 hidden h-36 w-36 rounded-full bg-forest-900/5 sm:block"
          />
          <div className="relative overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-35px_rgba(10,32,24,0.55)]">
            <img
              src={asset('/images/about.webp')}
              alt="Cleaner in a green uniform polishing a white kitchen worktop in a bright modern home"
              width={1000}
              height={750}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute bottom-0 left-4 right-4 rounded-2xl border border-white/60 bg-white/95 px-5 py-4 shadow-xl backdrop-blur sm:left-8 sm:right-auto sm:max-w-xs">
            <p className="text-sm font-semibold text-forest-950">Domestic &amp; Commercial Cleaning</p>
            <p className="mt-0.5 text-sm text-forest-900/65">Serving homes and businesses across London</p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-fresh-600">
              <span aria-hidden="true" className="h-px w-6 bg-fresh-500" />
              About Us
            </p>
            <h2
              id="about-heading"
              className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-forest-950 sm:text-4xl lg:text-[2.6rem]"
            >
              Making Every Space Feel Fresh and Beautiful.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-forest-900/75">
              Welcome to Freshness Cleaning Solutions, your trusted partner in creating cleaner,
              healthier and more vibrant living and working spaces in the heart of London.
            </p>
            <p className="mt-4 leading-relaxed text-forest-900/70">
              At Freshness Cleaning Solutions, we understand that a clean environment is the
              foundation of well-being and productivity. With years of experience and a commitment to
              excellence, we have become a leading name in the domestic and commercial cleaning
              industry across London.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl bg-cream px-4 py-3.5 text-[0.95rem] font-medium text-forest-900"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-fresh-500 text-forest-950">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <a href="#services" className={`${btnDark} mt-9`}>
              Explore Our Services
              <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
