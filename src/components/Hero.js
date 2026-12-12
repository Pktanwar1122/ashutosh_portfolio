import Image from 'next/image';
import Link from 'next/link';
import site from '@/content/site';
import portrait from '@/assets/site/portrait.webp';

function Hero() {
  return (
    <section className="shell">
      <div className="grid-12 gap-y-14 pt-12 pb-16 md:pt-20 md:pb-20">
        {/* left: location, title, intro */}
        <div className="col-span-12 flex flex-col md:col-span-8">
          <p
            className="text-[14px] tracking-[0.04em] text-mute uppercase md:text-[17px]"
            data-intro
          >
            Based in {site.location}
          </p>

          <h1
            className="mt-8 font-display text-[clamp(72px,12.8vw,204px)] leading-[0.94] font-medium tracking-[-0.045em] md:mt-12"
            style={{ fontVariationSettings: "'opsz' 72" }}
            aria-label={site.role}
          >
            {['Creative', 'Director.'].map((line, i) => {
              return (
                <span key={line} aria-hidden="true" className="block overflow-hidden pb-[0.06em]">
                  <span
                    data-intro="word"
                    style={{ '--delay': `${150 + i * 120}ms` }}
                    className="block"
                  >
                    {line}
                  </span>
                </span>
              );
            })}
          </h1>

          <div className="mt-12 md:mt-auto md:pt-16" data-intro style={{ '--delay': '550ms' }}>
            <p className="max-w-[48ch] text-[17px] leading-[1.6] text-ink/80 md:text-[20px]">
              I’m Ashutosh, a {site.role} working across brands, campaigns and culture, with
              experience leading creative teams and developing work for Indian and international
              markets.
            </p>
            <Link
              href="/about/"
              className="mt-6 inline-block border-b-[1.5px] border-current pb-0.5 text-[15px] tracking-[0.04em] uppercase hover:opacity-60 md:text-[18px]"
            >
              More about me ↗
            </Link>
          </div>
        </div>

        {/* right: portrait */}
        <div className="col-span-8 sm:col-span-5 md:col-span-3 md:col-start-10">
          <div
            className="relative aspect-[3/4] overflow-hidden bg-line"
            data-intro="clip"
            style={{ '--delay': '300ms' }}
          >
            <Image
              src={portrait}
              alt={`Portrait of ${site.name}`}
              fill
              priority
              placeholder="blur"
              sizes="(min-width: 768px) 25vw, 66vw"
              className="object-cover grayscale"
            />
          </div>
          <p
            className="mt-5 text-[14px] tracking-[0.04em] text-mute uppercase md:text-[17px]"
            data-intro
            style={{ '--delay': '700ms' }}
          >
            Est. {site.established}
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
