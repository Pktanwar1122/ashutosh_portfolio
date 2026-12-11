import Image from 'next/image';
import site from '@/content/site';
import portrait from '@/assets/site/portrait.jpg';

// headline split into words so each can rise in on load; serif marks the italic words
const words = [
  { text: 'Ashutosh' },
  { text: 'Kumar' },
  { portrait: true },
  { text: 'is' },
  { text: 'a' },
  { text: 'creative' },
  { text: 'director' },
  { text: 'shaping' },
  { text: 'brands,', serif: true },
  { text: 'campaigns', serif: true },
  { text: 'and' },
  { text: 'culture', serif: true },
  { text: 'from' },
  { text: 'New' },
  { text: 'Delhi.' },
];

function Hero() {
  return (
    <section className="shell flex min-h-svh flex-col justify-between pt-28 pb-8 md:pt-36">
      <div className="grid-12 label" data-intro>
        <p className="col-span-6 md:col-span-3">(Est. {site.established})</p>
        <p className="col-span-6 text-right md:col-span-3 md:col-start-10">
          Portfolio {site.workYears}
        </p>
      </div>

      <h1
        className="my-16 max-w-[16ch] text-[clamp(44px,6.6vw,112px)] leading-[1.02] font-normal tracking-[-0.05em]"
        aria-label={`${site.name} is a creative director shaping brands, campaigns and culture from New Delhi.`}
      >
        {words.map((word, i) => {
          const delay = { '--delay': `${150 + i * 55}ms` };
          if (word.portrait) {
            return (
              <span
                key="portrait"
                aria-hidden="true"
                data-intro="pill"
                style={delay}
                className="relative mr-[0.22em] inline-block h-[0.78em] w-[1.5em] translate-y-[0.08em] overflow-hidden rounded-full align-baseline"
              >
                <Image
                  src={portrait}
                  alt=""
                  fill
                  priority
                  sizes="12vw"
                  className="object-cover object-[50%_25%] grayscale"
                />
              </span>
            );
          }
          return (
            <span
              key={`${word.text}-${i}`}
              aria-hidden="true"
              className="inline-block overflow-hidden pb-[0.08em] align-top"
            >
              <span
                data-intro="word"
                style={delay}
                className={`inline-block ${word.serif ? 'font-serif tracking-[-0.02em] italic' : ''}`}
              >
                {word.text}
              </span>
              {' '}
            </span>
          );
        })}
      </h1>

      <div className="grid-12 items-end gap-y-6" data-intro style={{ '--delay': '900ms' }}>
        <p className="col-span-12 max-w-[40ch] text-[15px] leading-relaxed text-ink/75 md:col-span-3 md:col-start-7">
          {site.intro}
        </p>
        <a
          href="#work"
          className="label col-span-12 flex items-center gap-2 md:col-span-3 md:col-start-10 md:justify-end"
        >
          <span className="link-line">Selected work</span>
          <span aria-hidden="true" className="animate-[nudge_2.4s_ease-in-out_infinite]">
            ↓
          </span>
        </a>
      </div>
    </section>
  );
}

export default Hero;
