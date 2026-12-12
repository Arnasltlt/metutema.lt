import { useTranslations } from 'next-intl';

export default function Hero() {
  const t = useTranslations('hero');
  const tExamples = useTranslations('examples');

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
      {/* Cover photograph */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src="/images/ice/hero.jpg"
          alt=""
          className="cover-photo h-full w-full object-cover object-[38%_center]"
        />
        {/* Duotone wash into the page's midnight */}
        <div className="absolute inset-0 bg-navy-deep/35 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f24] via-[#0a0f24]/25 to-[#0a0f24]/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0f24]/55 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 pt-40 md:px-10 md:pb-20">
        <h1
          className="cover-rise font-serif text-[clamp(4.2rem,13vw,11rem)] font-semibold leading-[0.92] tracking-tight text-cream"
          style={{ animationDelay: '0.15s' }}
        >
          {t('title')}
        </h1>

        <div
          className="cover-rise mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
          style={{ animationDelay: '0.4s' }}
        >
          <p className="max-w-md text-balance text-lg leading-relaxed text-cream/85 md:text-xl">
            {t('subtitle')}
          </p>

          <a
            href="#years"
            className="group inline-flex items-baseline gap-3 text-base text-cream/85 transition-colors hover:text-cream"
          >
            <span aria-hidden="true">⛸️</span>
            <span className="font-serif text-xl italic text-amber-light underline decoration-amber/40 underline-offset-8 transition-colors group-hover:decoration-amber">
              {tExamples('iceYear.title')}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
