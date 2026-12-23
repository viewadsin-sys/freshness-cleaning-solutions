import { Quote, Star } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { reviews } from '../data/site';
import { container } from '../lib/ui';

export default function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28">
      <div className={container}>
        <SectionHeading
          id="reviews-heading"
          eyebrow="Customer Reviews"
          title="What Our Clients Say"
          description="Genuine five-star Google reviews from customers of Freshness Cleaning Solutions, as shared on the company's existing website."
          align="center"
        />

        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <li key={review.name}>
              <Reveal delay={(index % 3) * 90} className="h-full">
                <figure className="flex h-full flex-col rounded-3xl border border-forest-900/5 bg-cream p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_24px_50px_-28px_rgba(10,32,24,0.35)]">
                  <div className="flex items-center justify-between">
                    <div
                      role="img"
                      aria-label={`${review.rating} out of 5 stars`}
                      className="flex gap-0.5 text-amber-400"
                    >
                      {Array.from({ length: review.rating }).map((_, starIndex) => (
                        <Star key={starIndex} className="h-4 w-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <Quote className="h-6 w-6 text-fresh-300" aria-hidden="true" />
                  </div>
                  <blockquote className="mt-5 flex-1 text-[0.975rem] leading-relaxed text-forest-900/80">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-forest-900/10 pt-5">
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest-900 text-sm font-semibold text-fresh-300"
                    >
                      {review.name
                        .split(' ')
                        .map((part) => part[0])
                        .slice(0, 2)
                        .join('')}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-forest-950">{review.name}</p>
                      <p className="text-xs font-medium text-forest-900/55">{review.source}</p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal delay={120} className="mt-10 text-center">
          <p className="mx-auto max-w-2xl text-sm text-forest-900/55">
            Reviews are shown as published on the existing Freshness Cleaning Solutions website. No
            reviews have been added or edited.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
