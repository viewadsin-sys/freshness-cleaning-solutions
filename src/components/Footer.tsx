import { useState } from 'react';
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import PolicyModal from './PolicyModal';
import {
  ADDRESS,
  ADDRESS_FULL,
  EMAIL,
  PHONE_DISPLAY,
  PHONE_TEL,
  navLinks,
  services,
} from '../data/site';
import { asset, container } from '../lib/ui';

type Policy = 'privacy' | 'terms' | null;

function PrivacyContent() {
  return (
    <>
      <p className="rounded-2xl bg-cream px-4 py-3 text-sm text-forest-900/70">
        Demo policy text. The live policies must be supplied and approved by Freshness Cleaning
        Solutions before launch.
      </p>
      <div>
        <h3 className="font-semibold text-forest-950">This demonstration website</h3>
        <p className="mt-1">
          This site is a design concept by VIEWADS. It does not use cookies, analytics or tracking,
          and it has no backend.
        </p>
      </div>
      <div>
        <h3 className="font-semibold text-forest-950">The quote form</h3>
        <p className="mt-1">
          Details you type into the demo form stay in your browser for this visit only. They are not
          sent, saved or shared. When you close or refresh the page, they are gone.
        </p>
      </div>
      <div>
        <h3 className="font-semibold text-forest-950">Contacting the company</h3>
        <p className="mt-1">
          If you call or email Freshness Cleaning Solutions using the details on this page, your
          message goes directly to the company and is handled under its own privacy practices.
        </p>
      </div>
      <div>
        <h3 className="font-semibold text-forest-950">Fonts and images</h3>
        <p className="mt-1">
          The Figtree font is hosted on this site, so no third-party font requests are made.
        </p>
      </div>
    </>
  );
}

function TermsContent() {
  return (
    <>
      <p className="rounded-2xl bg-cream px-4 py-3 text-sm text-forest-900/70">
        Demo terms. The live terms and conditions must be supplied and approved by Freshness
        Cleaning Solutions before launch.
      </p>
      <div>
        <h3 className="font-semibold text-forest-950">Demonstration website</h3>
        <p className="mt-1">
          This website is a redesign concept created by VIEWADS to show how Freshness Cleaning
          Solutions could present its services online. It is not the company&apos;s live booking
          system.
        </p>
      </div>
      <div>
        <h3 className="font-semibold text-forest-950">Quotes and bookings</h3>
        <p className="mt-1">
          Nothing on this page is a binding quote. The demo form does not send enquiries. Prices,
          availability and service details must be confirmed directly with Freshness Cleaning
          Solutions.
        </p>
      </div>
      <div>
        <h3 className="font-semibold text-forest-950">Content and images</h3>
        <p className="mt-1">
          Company details, service names and customer reviews come from the existing Freshness
          Cleaning Solutions website. Service photography is for demonstration only.
        </p>
      </div>
      <div>
        <h3 className="font-semibold text-forest-950">Contact</h3>
        <p className="mt-1">
          For bookings or questions, call {PHONE_DISPLAY} or email {EMAIL}.
        </p>
      </div>
    </>
  );
}

export default function Footer() {
  const [policy, setPolicy] = useState<Policy>(null);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-950 text-white/70">
      <div className={`${container} pb-8 pt-16`}>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-3">
            <a
              href="#home"
              aria-label="Freshness Cleaning Solutions – back to top"
              className="inline-flex rounded-2xl bg-white px-4 py-3"
            >
              <img
                src={asset('/logo.png')}
                alt="Freshness Cleaning Solutions logo"
                width={481}
                height={269}
                loading="lazy"
                className="h-12 w-auto"
              />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
              Professional domestic, commercial and short-term rental cleaning services across
              London. A fresher space, a better feeling.
            </p>
            <a
              href={`tel:${PHONE_TEL}`}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Phone className="h-4 w-4 text-fresh-300" aria-hidden="true" />
              {PHONE_DISPLAY}
            </a>
          </div>

          <nav aria-label="Footer quick links" className="lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-fresh-300">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer services" className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-fresh-300">
              Cleaning Services
            </h3>
            <ul className="mt-4 grid gap-2.5 text-sm sm:grid-cols-2 lg:grid-cols-1">
              {services.map((service) => (
                <li key={service.id}>
                  <a href="#services" className="transition-colors hover:text-white">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-fresh-300">
              Contact
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li>
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="inline-flex items-start gap-2.5 transition-colors hover:text-white"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-fresh-300" aria-hidden="true" />
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-start gap-2.5 break-all transition-colors hover:text-white"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-fresh-300" aria-hidden="true" />
                  {EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-fresh-300" aria-hidden="true" />
                <address className="not-italic leading-relaxed">
                  {ADDRESS.line1}, {ADDRESS.line2}, {ADDRESS.city}, {ADDRESS.postcode}
                </address>
              </li>
            </ul>

            <h3 className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-fresh-300">
              Service Areas
            </h3>
            <p className="mt-3 text-sm leading-relaxed">
              <a href="#locations" className="font-medium text-white transition-colors hover:text-fresh-300">
                London
              </a>{' '}
              – domestic, commercial and Airbnb cleaning across the city.
            </p>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-white/65">
          <span className="font-semibold text-white">Service areas:</span> London ·{' '}
          <a href="#locations" className="underline-offset-4 hover:text-white hover:underline">
            Domestic cleaning in London
          </a>{' '}
          ·{' '}
          <a href="#locations" className="underline-offset-4 hover:text-white hover:underline">
            Commercial cleaning in London
          </a>{' '}
          ·{' '}
          <a href="#locations" className="underline-offset-4 hover:text-white hover:underline">
            Airbnb cleaning in London
          </a>
        </div>

        <div className="mt-8 flex flex-col gap-5 border-t border-white/10 pt-7 text-xs leading-relaxed text-white/50 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {year} Freshness Cleaning Solutions. All rights reserved.{' '}
            <span className="block sm:inline">
              Website concept by{' '}
              <span className="font-semibold text-white">VIEWADS</span> – Ideas. Marketing. Growth.
            </span>
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => setPolicy('privacy')}
              className="underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setPolicy('terms')}
              className="underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              Terms and Conditions
            </button>
            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              Top
            </a>
          </div>
        </div>

        <p className="mt-5 text-xs text-white/35">
          Demonstration website concept. This is not the official website of Freshness Cleaning
          Solutions. Address shown as published publicly ({ADDRESS_FULL}); confirm details before
          launch.
        </p>
      </div>

      <PolicyModal
        open={policy !== null}
        title={policy === 'terms' ? 'Terms and Conditions' : 'Privacy Policy'}
        onClose={() => setPolicy(null)}
      >
        {policy === 'terms' ? <TermsContent /> : <PrivacyContent />}
      </PolicyModal>
    </footer>
  );
}
