import { useTranslations } from 'next-intl';
import Reveal from './Reveal';

export default function Footer() {
  const t = useTranslations('footer');
  const tHero = useTranslations('hero');

  return (
    <footer className="relative px-6 pb-14 pt-8">
      <div className="mx-auto max-w-6xl">
        <div className="hairline mb-16" aria-hidden="true" />

        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow mb-7">{t('subtitle')}</p>
            <p className="text-balance font-serif text-2xl font-medium italic leading-relaxed text-cream/90 md:text-[2rem] md:leading-snug">
              “{t('closing')}”
            </p>
          </div>
        </Reveal>

        <div className="mt-16 flex items-center justify-between text-sm text-cream/45">
          <a href="#top" className="font-serif font-semibold text-cream/70 transition-colors hover:text-amber-light">
            {tHero('title')}
            <span className="text-amber">.</span>
          </a>
          <span aria-hidden="true" className="text-amber/50">✦</span>
          <span>{t('subtitle')}</span>
        </div>
      </div>
    </footer>
  );
}
