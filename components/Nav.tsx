'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

export default function Nav() {
  const tHero = useTranslations('hero');
  const tConcept = useTranslations('concept');
  const tRules = useTranslations('rules');
  const tExamples = useTranslations('examples');
  const tLang = useTranslations('language');
  const pathname = usePathname();
  const currentLocale = pathname.split('/')[1] || 'lt';
  const otherLocale = currentLocale === 'lt' ? 'en' : 'lt';
  const otherPath = pathname.replace(`/${currentLocale}`, `/${otherLocale}`);

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#concept', label: tConcept('title') },
    { href: '#rules', label: tRules('title') },
    { href: '#years', label: tExamples('title') },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled
          ? 'border-b border-white/[0.07] bg-navy-deep/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-gradient-to-b from-navy-deep/60 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10">
        <a
          href="#top"
          className="font-serif text-lg font-semibold tracking-tight text-cream transition-colors hover:text-amber-light"
        >
          {tHero('title')}
        </a>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Sections">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-cream/70 transition-colors hover:text-cream"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <Link
          href={otherPath}
          className="text-sm font-medium text-cream/70 underline decoration-amber/50 decoration-1 underline-offset-4 transition-colors hover:text-cream hover:decoration-amber"
          aria-label={`Switch language to ${tLang('switch')}`}
        >
          {tLang('switch')}
        </Link>
      </div>
    </header>
  );
}
