import { useTranslations } from 'next-intl';

export default function Concept() {
  const t = useTranslations('concept');

  return (
    <section id="concept" className="scroll-mt-16 px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-serif text-4xl font-semibold tracking-tight text-cream md:text-5xl">
          {t('title')}
        </h2>

        <p className="mt-10 max-w-3xl text-balance font-serif text-2xl leading-snug text-cream/90 md:text-[2rem] md:leading-[1.35]">
          {t('intro')}
        </p>

        <div className="mt-14 grid gap-10 border-t border-white/[0.08] pt-10 md:grid-cols-2 md:gap-16">
          <p className="max-w-prose text-lg leading-relaxed text-cream/70">
            {t('point1')}
          </p>
          <p className="max-w-prose text-lg leading-relaxed text-cream/70">
            {t('point2')}
          </p>
        </div>

        <div className="mt-20 grid gap-10 md:grid-cols-12 md:gap-16">
          <h3 className="font-serif text-3xl font-semibold leading-tight text-amber md:col-span-5 md:text-4xl">
            {t('solution')}
          </h3>
          <div className="md:col-span-7">
            <p className="max-w-2xl font-serif text-2xl italic leading-relaxed text-cream/90">
              “{t('idea')}”
            </p>
            <p className="mt-7 max-w-prose text-lg leading-relaxed text-cream/70">
              {t('vision')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
