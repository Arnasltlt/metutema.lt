import { useTranslations } from 'next-intl';

export default function Rules() {
  const t = useTranslations('rules');

  const core = [t('core.rule1'), t('core.rule2'), t('core.rule3'), t('core.rule4')];
  const suggestions = [t('suggestions.sug1'), t('suggestions.sug2'), t('suggestions.sug3')];
  const learning = [t('learning.item1'), t('learning.item2'), t('learning.item3')];

  return (
    <section id="rules" className="scroll-mt-16 px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-serif text-4xl font-semibold tracking-tight text-cream md:text-5xl">
          {t('title')}
        </h2>

        <h3 className="mt-16 font-serif text-2xl font-semibold text-amber">
          {t('core.title')}
        </h3>
        <ol className="mt-8 grid gap-x-16 md:grid-cols-2">
          {core.map((rule, i) => (
            <li
              key={i}
              className="flex gap-7 border-t border-white/[0.08] py-7"
            >
              <span className="font-serif text-3xl font-semibold leading-none text-amber/60">
                {i + 1}
              </span>
              <p className="max-w-prose pt-0.5 text-lg leading-relaxed text-cream/85">
                {rule}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-14 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-amber">
              {t('suggestions.title')}
            </h3>
            <ul className="mt-7 space-y-5">
              {suggestions.map((item, i) => (
                <li key={i} className="max-w-prose text-base leading-relaxed text-cream/70">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-2xl font-semibold text-amber">
              {t('learning.title')}
            </h3>
            <ul className="mt-7 space-y-5">
              {learning.map((item, i) => (
                <li key={i} className="max-w-prose text-base leading-relaxed text-cream/70">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
