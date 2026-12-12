'use client';

import { useTranslations } from 'next-intl';
import { InstagramEmbed } from 'react-social-media-embed';
import Reveal from './Reveal';

function Gallery({ images, label }: { images: string[]; label: string }) {
  const spans = [
    'col-span-2 row-span-2',
    'col-span-2',
    'col-span-1',
    'col-span-1',
  ];
  return (
    <div className="grid aspect-[4/3] grid-cols-4 grid-rows-2 gap-3 md:gap-4">
      {images.map((src, idx) => (
        <figure
          key={src}
          className={`group relative overflow-hidden rounded-2xl border border-white/[0.07] shadow-lg shadow-black/30 ${spans[idx]}`}
        >
          <img
            src={src}
            alt={`${label} ${idx + 1}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/35 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            aria-hidden="true"
          />
        </figure>
      ))}
    </div>
  );
}

function YearHeader({ emoji, title }: { emoji: string; title: string }) {
  return (
    <div className="mb-9 flex items-center gap-5">
      <span
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-amber/25 bg-amber/[0.07] text-2xl shadow-lg shadow-black/20"
        aria-hidden="true"
      >
        {emoji}
      </span>
      <h3 className="font-serif text-3xl font-semibold tracking-tight text-cream md:text-4xl">
        {title}
      </h3>
      <span className="hairline hidden flex-1 sm:block" aria-hidden="true" />
    </div>
  );
}

function Highlights({ items }: { items: string[] }) {
  return (
    <ul className="space-y-4">
      {items.map((item, i) => (
        <li
          key={i}
          className="flex gap-4 border-b border-white/[0.06] pb-4 text-base leading-relaxed text-cream/85 last:border-b-0 last:pb-0 md:text-lg"
        >
          <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-amber" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Examples() {
  const t = useTranslations('examples');

  const iceItems = [t('iceYear.items.0'), t('iceYear.items.1'), t('iceYear.items.2')];
  const spaceItems = [
    t('spaceYear.items.0'),
    t('spaceYear.items.1'),
    t('spaceYear.items.2'),
    t('spaceYear.items.3'),
    t('spaceYear.items.4'),
    t('spaceYear.items.5'),
  ];
  const teaItems = [
    t('teaYear.items.0'),
    t('teaYear.items.1'),
    t('teaYear.items.2'),
    t('teaYear.items.3'),
    t('teaYear.items.4'),
  ];

  return (
    <section id="years" className="relative scroll-mt-20 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-16 max-w-3xl md:mb-20">
            <h2 className="text-balance font-serif text-4xl font-semibold tracking-tight text-cream md:text-5xl">
              {t('title')}
            </h2>
            <p className="mt-5 text-lg italic leading-relaxed text-cream/65">
              {t('newYear')}
            </p>
          </div>
        </Reveal>

        <div className="space-y-24 md:space-y-32">
          {/* Ice Skating — 2026 */}
          <article>
            <Reveal>
              <YearHeader emoji="⛸️" title={t('iceYear.title')} />
            </Reveal>
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal>
                <Highlights items={iceItems} />
              </Reveal>
              <Reveal delay={120}>
                <Gallery
                  label="Ice skating year memory"
                  images={[
                    '/images/ice/IMG_0001.jpg',
                    '/images/ice/IMG_0002.jpg',
                    '/images/ice/IMG_0003.jpg',
                    '/images/ice/IMG_0004.jpg',
                  ]}
                />
              </Reveal>
            </div>
          </article>

          {/* Space Year */}
          <article>
            <Reveal>
              <YearHeader emoji="🚀" title={t('spaceYear.title')} />
            </Reveal>
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal className="order-2 lg:order-1">
                <div className="glass mx-auto w-fit max-w-full overflow-hidden rounded-3xl p-2">
                  <InstagramEmbed
                    url="https://www.instagram.com/p/DS4UHCjiH_Y/?img_index=1"
                    width={340}
                    captioned
                  />
                </div>
              </Reveal>
              <Reveal delay={120} className="order-1 lg:order-2">
                <Highlights items={spaceItems} />
              </Reveal>
            </div>
          </article>

          {/* Tea Year */}
          <article>
            <Reveal>
              <YearHeader emoji="🍵" title={t('teaYear.title')} />
            </Reveal>
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal>
                <Highlights items={teaItems} />
              </Reveal>
              <Reveal delay={120}>
                <Gallery
                  label="Tea year memory"
                  images={[
                    '/images/tea/IMG_4793.jpg',
                    '/images/tea/IMG_7158.jpg',
                    '/images/tea/IMG_7159.jpg',
                    '/images/tea/IMG_7164.jpg',
                  ]}
                />
              </Reveal>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
