import { useEffect, useState } from 'react';
import { ArrowRight, Menu, Phone, X } from 'lucide-react';
import { navLinks, PHONE_DISPLAY, PHONE_TEL } from '../data/site';
import { asset } from '../lib/ui';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white/92 backdrop-blur-md transition-shadow duration-300 ${
        scrolled || open
          ? 'shadow-[0_10px_30px_-20px_rgba(10,32,24,0.5)]'
          : 'shadow-[0_1px_0_0_rgba(10,32,24,0.06)]'
      }`}
    >
      <div className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:h-20 lg:px-10">
        <a href="#home" aria-label="Freshness Cleaning Solutions – back to top" className="flex shrink-0 items-center">
          <img
            src={asset('/logo.png')}
            alt="Freshness Cleaning Solutions logo"
            className="h-11 w-auto sm:h-12 lg:h-13"
          />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-[0.95rem] font-medium text-forest-900/80 transition-colors hover:bg-fresh-50 hover:text-forest-950"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${PHONE_TEL}`}
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-forest-900 transition-colors hover:bg-fresh-50 xl:inline-flex"
          >
            <Phone className="h-4 w-4 text-fresh-600" aria-hidden="true" />
            {PHONE_DISPLAY}
          </a>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="hidden items-center gap-1.5 rounded-full bg-forest-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-forest-800 sm:inline-flex"
          >
            Get a Free Quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest-900/10 text-forest-900 transition-colors hover:bg-fresh-50 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-menu" className="animate-fade-up border-t border-forest-900/10 bg-white lg:hidden">
          <nav aria-label="Mobile" className="mx-auto w-full max-w-7xl px-5 pb-6 pt-4 sm:px-8">
            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 text-base font-medium text-forest-900 transition-colors hover:bg-fresh-50"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 grid gap-2.5">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-fresh-500 px-5 py-3.5 text-base font-semibold text-forest-950 transition-colors hover:bg-fresh-400"
              >
                Get a Free Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`tel:${PHONE_TEL}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-forest-900/15 px-5 py-3.5 text-base font-semibold text-forest-900 transition-colors hover:bg-fresh-50"
              >
                <Phone className="h-4 w-4 text-fresh-600" aria-hidden="true" />
                Call {PHONE_DISPLAY}
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
