import { useTranslations } from 'next-intl';
import Reveal from './Reveal';

export default function Concept() {
  const t = useTranslations('concept');

  const points = [t('point1'), t('point2')];

  return (
    <section id="concept" className="relative scroll-mt-20 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="eyebrow mb-5 flex items-center gap-4">
            <span className="h-px w-10 bg-amber/40" aria-hidden="true" />
            {t('title')}
          </p>
        </Reveal>

        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* The problem */}
          <div className="lg:col-span-5">
            <Reveal>
              <h2 className="text-balance font-serif text-3xl font-semibold leading-snug text-cream md:text-4xl">
                {t('intro')}
              </h2>
            </Reveal>

            <div className="mt-10 space-y-8">
              {points.map((point, i) => (
                <Reveal key={i} delay={i * 120}>
                  <div className="flex gap-5">
                    <span className="font-serif text-sm font-semibold tracking-widest text-amber/70">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <p className="border-l border-white/10 pl-5 text-base leading-relaxed text-cream/70 md:text-lg">
                      {point}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* The solution */}
          <Reveal delay={150} className="lg:col-span-7">
            <div className="glass relative overflow-hidden rounded-3xl p-8 md:p-12">
              <div
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber/10 blur-[90px]"
                aria-hidden="true"
              />
              <div className="relative">
                <div className="mb-7 flex items-center gap-3" aria-hidden="true">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-amber/40 bg-amber/10">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber shadow-[0_0_10px_2px_rgba(212,165,116,0.55)]" />
                  </span>
                  <span className="hairline flex-1" />
                </div>

                <h3 className="font-serif text-3xl font-semibold leading-tight text-amber md:text-[2.6rem] md:leading-[1.15]">
                  {t('solution')}
                </h3>

                <p className="mt-6 font-serif text-xl italic leading-relaxed text-cream/90 md:text-2xl">
                  “{t('idea')}”
                </p>

                <p className="mt-7 border-t border-white/[0.08] pt-6 text-base leading-relaxed text-cream/70 md:text-lg">
                  {t('vision')}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
