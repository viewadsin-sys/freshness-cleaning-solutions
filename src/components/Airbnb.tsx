import { ArrowRight, BedDouble, CalendarCheck, Sparkles } from 'lucide-react';
import Reveal from './Reveal';
import { asset, btnPrimary, container } from '../lib/ui';

const items = [
  {
    title: 'Property Cleaning',
    description:
      'Cleaning for your short-term rental, from kitchens and bathrooms to bedrooms and living areas.',
    icon: BedDouble,
  },
  {
    title: 'Guest-Ready Presentation',
    description:
      'Beds made, surfaces polished and finishing touches checked so the property looks its best for every arrival.',
    icon: Sparkles,
  },
  {
    title: 'Cleaning Support Between Stays',
    description:
      'Cleaning arranged around your bookings, with photos sent after each clean and anything that needs restocking reported.',
    icon: CalendarCheck,
  },
];

type AirbnbProps = {
  onEnquire: (service: string) => void;
};

export default function Airbnb({ onEnquire }: AirbnbProps) {
  return (
    <section
      id="airbnb"
      aria-labelledby="airbnb-heading"
      className="relative scroll-mt-24 overflow-hidden bg-forest-950 py-20 text-white sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute -right-24 top-0 h-96 w-96 rounded-full bg-fresh-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-forest-500/20 blur-3xl"
      />

      <div className={`${container} relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16`}>
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-fresh-300">
              <span aria-hidden="true" className="h-px w-6 bg-fresh-300" />
              Airbnb &amp; Short-Term Rentals
            </p>
            <h2
              id="airbnb-heading"
              className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.6rem]"
            >
              A Fresh Welcome for Every Guest.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/75">
              Keep your short-term rental property looking its best with professional cleaning
              solutions designed to create a welcoming guest experience.
            </p>
          </Reveal>

          <ul className="mt-8 space-y-3">
            {items.map((item, index) => (
              <li key={item.title}>
                <Reveal delay={80 + index * 80}>
                  <div className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-fresh-400/15 text-fresh-300">
                      <item.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-white sm:text-lg">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-white/65 sm:text-[0.95rem]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal delay={320}>
            <button type="button" onClick={() => onEnquire('Airbnb Cleaning')} className={`${btnPrimary} mt-9 w-full sm:w-auto`}>
              Enquire About Airbnb Cleaning
              <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] ring-1 ring-white/10 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)]">
              <img
                src={asset('/images/service-airbnb.webp')}
                alt="Guest-ready Airbnb bedroom with crisp white linen, folded towels and fresh flowers"
                width={1000}
                height={750}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl border border-white/15 bg-forest-950/85 px-5 py-4 backdrop-blur-md sm:left-8 sm:right-auto">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-fresh-400/20 text-fresh-300">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">Guest-ready cleaning</p>
                <p className="text-xs text-white/65">Short-term rentals across London</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
