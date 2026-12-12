import { useTranslations } from 'next-intl';
import Reveal from './Reveal';

export default function Rules() {
  const t = useTranslations('rules');

  const core = [t('core.rule1'), t('core.rule2'), t('core.rule3'), t('core.rule4')];
  const suggestions = [t('suggestions.sug1'), t('suggestions.sug2'), t('suggestions.sug3')];
  const learning = [t('learning.item1'), t('learning.item2'), t('learning.item3')];

  return (
    <section id="rules" className="relative scroll-mt-20 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-14 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="eyebrow mb-5 flex items-center gap-4">
                <span className="h-px w-10 bg-amber/40" aria-hidden="true" />
                {t('core.title')}
              </p>
              <h2 className="font-serif text-4xl font-semibold tracking-tight text-cream md:text-5xl">
                {t('title')}
              </h2>
            </div>
          </div>
        </Reveal>

        {/* Strict rules */}
        <div className="grid gap-4 sm:grid-cols-2">
          {core.map((rule, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className="group glass flex h-full gap-6 rounded-3xl p-7 transition-colors duration-500 hover:border-amber/30 md:p-8">
                <span className="font-serif text-4xl font-semibold leading-none text-amber/50 transition-colors duration-500 group-hover:text-amber md:text-5xl">
                  {i + 1}
                </span>
                <p className="pt-1 text-base leading-relaxed text-cream/85 md:text-lg">
                  {rule}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Suggestions + learnings */}
        <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-16">
          <Reveal>
            <h3 className="mb-6 flex items-center gap-4 font-serif text-2xl font-semibold text-amber-light">
              {t('suggestions.title')}
              <span className="hairline flex-1" aria-hidden="true" />
            </h3>
            <ul className="space-y-5">
              {suggestions.map((item, i) => (
                <li key={i} className="flex gap-4 text-base leading-relaxed text-cream/75">
                  <span className="mt-0.5 shrink-0 text-amber" aria-hidden="true">
                    →
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <h3 className="mb-6 flex items-center gap-4 font-serif text-2xl font-semibold text-amber-light">
              {t('learning.title')}
              <span className="hairline flex-1" aria-hidden="true" />
            </h3>
            <ul className="space-y-5">
              {learning.map((item, i) => (
                <li key={i} className="flex gap-4 text-base leading-relaxed text-cream/75">
                  <span className="mt-1 shrink-0 text-xs text-amber" aria-hidden="true">
                    ✦
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
