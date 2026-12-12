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
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, y / max) : 0);
    };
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
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-navy-deep/75 backdrop-blur-xl border-b border-white/[0.06] shadow-lg shadow-black/20'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#top"
          className="font-serif text-lg font-semibold tracking-tight text-cream transition-colors hover:text-amber-light"
        >
          {tHero('title')}
          <span className="text-amber">.</span>
        </a>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Sections">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-cream/65 transition-colors hover:text-amber-light"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <Link
          href={otherPath}
          className="rounded-full border border-amber/30 px-4 py-1.5 text-sm font-semibold text-amber transition-all hover:border-amber/60 hover:bg-amber/10 hover:text-amber-light"
          aria-label={`Switch language to ${tLang('switch')}`}
        >
          {tLang('switch')}
        </Link>
      </div>

      {/* Reading progress */}
      <div
        className="absolute bottom-0 left-0 h-px bg-gradient-to-r from-amber-dark via-amber to-amber-light transition-[width] duration-150 ease-out"
        style={{ width: `${progress * 100}%` }}
        aria-hidden="true"
      />
    </header>
  );
}
