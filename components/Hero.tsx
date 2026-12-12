import { useTranslations } from 'next-intl';

export default function Hero() {
  const t = useTranslations('hero');
  const tExamples = useTranslations('examples');

  return (
    <section
      id="top"
      className="relative flex min-h-[94svh] flex-col items-center justify-center overflow-hidden px-6 pb-20 pt-28 text-center"
    >
      {/* Orbit rings behind the title */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[54%]"
        aria-hidden="true"
      >
        <div className="h-[34rem] w-[34rem] rounded-full border border-amber/[0.09] md:h-[44rem] md:w-[44rem]" />
        <div className="absolute inset-10 rounded-full border border-amber/[0.06] md:inset-16" />
        <div className="absolute inset-24 rounded-full border border-dashed border-amber/[0.08] md:inset-36" />
        <span className="animate-twinkle absolute left-[13%] top-[18%] text-sm text-amber/70">✦</span>
        <span className="animate-twinkle absolute right-[10%] top-[30%] text-xs text-amber/50 [animation-delay:1.2s]">✦</span>
        <span className="animate-twinkle absolute bottom-[16%] left-[22%] text-xs text-cream/40 [animation-delay:2.1s]">✦</span>
      </div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Current theme */}
        <a
          href="#years"
          className="rise-in group mb-9 inline-flex items-center gap-2.5 rounded-full border border-amber/25 bg-amber/[0.07] py-1.5 pl-3 pr-4 text-sm font-medium text-amber-light backdrop-blur-sm transition-all hover:border-amber/50 hover:bg-amber/[0.12]"
          style={{ animationDelay: '0.05s' }}
        >
          <span aria-hidden="true">⛸️</span>
          {tExamples('iceYear.title')}
          <span
            className="text-amber/70 transition-transform duration-300 group-hover:translate-x-0.5"
            aria-hidden="true"
          >
            →
          </span>
        </a>

        <h1
          className="rise-in font-serif text-7xl font-bold leading-[0.95] tracking-tight text-cream md:text-9xl"
          style={{ animationDelay: '0.15s' }}
        >
          {t('title')}
          <span className="text-amber">.</span>
        </h1>

        <p
          className="rise-in mt-7 max-w-xl text-balance text-lg leading-relaxed text-cream/75 md:text-xl"
          style={{ animationDelay: '0.3s' }}
        >
          {t('subtitle')}
        </p>

        <a
          href="#concept"
          className="rise-in mt-11 inline-flex items-center gap-2.5 rounded-full bg-amber px-7 py-3 text-sm font-semibold text-navy-deep shadow-lg shadow-amber/25 transition-all hover:-translate-y-0.5 hover:bg-amber-light hover:shadow-xl hover:shadow-amber/30"
          style={{ animationDelay: '0.45s' }}
        >
          {t('cta')}
          <span aria-hidden="true">↓</span>
        </a>
      </div>

      {/* Scroll cue */}
      <div
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="animate-cue block h-9 w-px bg-gradient-to-b from-transparent via-amber/60 to-amber/10" />
      </div>
    </section>
  );
}
