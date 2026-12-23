import Reveal from './Reveal';

type SectionHeadingProps = {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
};

export default function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
}: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <Reveal className={`max-w-2xl ${centered ? 'mx-auto text-center' : ''}`}>
      <p
        className={`inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] ${
          light ? 'text-fresh-300' : 'text-fresh-600'
        } ${centered ? 'justify-center' : ''}`}
      >
        <span
          aria-hidden="true"
          className={`h-px w-6 ${light ? 'bg-fresh-300' : 'bg-fresh-500'}`}
        />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.6rem] ${
          light ? 'text-white' : 'text-forest-950'
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`mt-5 text-lg leading-relaxed ${light ? 'text-white/75' : 'text-forest-900/70'}`}>
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
