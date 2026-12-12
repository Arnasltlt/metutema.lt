'use client';

import { useTranslations } from 'next-intl';
import { InstagramEmbed } from 'react-social-media-embed';

function ChapterTitle({ emoji, title }: { emoji: string; title: string }) {
  return (
    <div className="mb-10 flex items-baseline gap-4 border-b border-white/[0.08] pb-6">
      <span className="text-2xl" aria-hidden="true">
        {emoji}
      </span>
      <h3 className="font-serif text-3xl font-semibold tracking-tight text-cream md:text-4xl">
        {title}
      </h3>
    </div>
  );
}

function Highlights({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((item, i) => (
        <li
          key={i}
          className="border-b border-white/[0.06] py-4 text-lg leading-relaxed text-cream/85 first:pt-0 last:border-b-0"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function Photo({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <figure className={`group overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
      />
    </figure>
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
    <section id="years" className="scroll-mt-16 px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-3xl text-balance font-serif text-4xl font-semibold tracking-tight text-cream md:text-5xl">
          {t('title')}
        </h2>
        <p className="mt-6 max-w-2xl font-serif text-xl italic leading-relaxed text-cream/65">
          {t('newYear')}
        </p>

        <div className="mt-24 space-y-28 md:space-y-36">
          {/* Ice Skating — 2026 */}
          <article>
            <ChapterTitle emoji="⛸️" title={t('iceYear.title')} />
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <Highlights items={iceItems} />
              </div>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:col-span-8">
                <Photo
                  src="/images/ice/IMG_0001.jpg"
                  alt="Ice skating year memory 1"
                  className="col-span-2 row-span-2 aspect-[3/4] md:aspect-auto"
                />
                <Photo src="/images/ice/IMG_0003.jpg" alt="Ice skating year memory 2" className="aspect-[3/4]" />
                <Photo src="/images/ice/IMG_0006.jpg" alt="Ice skating year memory 3" className="aspect-[3/4]" />
                <Photo src="/images/ice/IMG_0002.jpg" alt="Ice skating year memory 4" className="aspect-[3/4]" />
                <Photo src="/images/ice/IMG_0004.jpg" alt="Ice skating year memory 5" className="aspect-[3/4]" />
                <Photo
                  src="/images/ice/IMG_0005.jpg"
                  alt="Ice skating year memory 6"
                  className="col-span-2 aspect-[16/8] md:col-span-4 md:aspect-[21/8]"
                />
              </div>
            </div>
          </article>

          {/* Space Year */}
          <article>
            <ChapterTitle emoji="🚀" title={t('spaceYear.title')} />
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="order-2 lg:order-1 lg:col-span-5">
                <div className="w-fit max-w-full overflow-hidden bg-white/[0.03] p-2">
                  <InstagramEmbed
                    url="https://www.instagram.com/p/DS4UHCjiH_Y/?img_index=1"
                    width={340}
                    captioned
                  />
                </div>
              </div>
              <div className="order-1 lg:order-2 lg:col-span-7">
                <Highlights items={spaceItems} />
              </div>
            </div>
          </article>

          {/* Tea Year */}
          <article>
            <ChapterTitle emoji="🍵" title={t('teaYear.title')} />
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <Highlights items={teaItems} />
              </div>
              <div className="grid grid-cols-2 gap-3 lg:col-span-7">
                <Photo src="/images/tea/IMG_4793.jpg" alt="Tea year memory 1" className="aspect-[3/4]" />
                <Photo src="/images/tea/IMG_7159.jpg" alt="Tea year memory 2" className="aspect-[3/4]" />
                <Photo src="/images/tea/IMG_7158.jpg" alt="Tea year memory 3" className="aspect-[3/4]" />
                <Photo src="/images/tea/IMG_7164.jpg" alt="Tea year memory 4" className="aspect-[3/4]" />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
