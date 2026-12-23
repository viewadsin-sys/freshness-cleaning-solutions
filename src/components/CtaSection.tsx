import { ArrowRight, Phone } from 'lucide-react';
import Reveal from './Reveal';
import { EMAIL, PHONE_DISPLAY, PHONE_TEL } from '../data/site';
import { btnGhostLight, btnPrimary, container } from '../lib/ui';

export default function CtaSection() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden bg-forest-900 py-20 text-white sm:py-24"
    >
      <div
        aria-hidden="true"
        className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-fresh-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 -right-16 h-96 w-96 rounded-full bg-fresh-400/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-fresh-400/50 to-transparent"
      />

      <div className={`${container} relative`}>
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-fresh-300">
            <span aria-hidden="true" className="h-px w-6 bg-fresh-300" />
            Get Started
            <span aria-hidden="true" className="h-px w-6 bg-fresh-300" />
          </p>
          <h2
            id="cta-heading"
            className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Ready to Bring Freshness Back to Your Space?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/75">
            Tell us what you need and let us help you find the right cleaning solution.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:items-center">
            <a href="#contact" className={btnPrimary}>
              Request a Free Quote
              <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
            </a>
            <a href={`tel:${PHONE_TEL}`} className={btnGhostLight}>
              Contact Our Team
              <Phone className="h-4.5 w-4.5" aria-hidden="true" />
            </a>
          </div>
          <p className="mt-6 text-sm text-white/55">
            Call {PHONE_DISPLAY} · Email {EMAIL}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
