import { useTranslations } from 'next-intl';

export default function Footer() {
  const t = useTranslations('footer');
  const tHero = useTranslations('hero');

  return (
    <footer className="px-6 pb-12 pt-4 md:px-10">
      <div className="mx-auto max-w-6xl border-t border-white/[0.08] pt-16">
        <p className="max-w-3xl text-balance font-serif text-3xl font-medium italic leading-snug text-cream/90 md:text-4xl">
          “{t('closing')}”
        </p>

        <div className="mt-16 flex items-baseline justify-between text-sm text-cream/50">
          <a
            href="#top"
            className="font-serif text-base font-semibold text-cream/80 transition-colors hover:text-amber-light"
          >
            {tHero('title')}
          </a>
          <span>{t('subtitle')}</span>
        </div>
      </div>
    </footer>
  );
}
