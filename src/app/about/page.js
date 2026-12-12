import Image from 'next/image';
import Clients from '@/components/Clients';
import site from '@/content/site';
import portrait from '@/assets/site/portrait.webp';

export const metadata = {
  title: 'About',
  description: site.bio[0],
  alternates: { canonical: '/about/' },
};

function AboutPage() {
  const details = [
    { label: 'Based in', value: site.location },
    { label: 'Practising since', value: site.established },
  ];

  return (
    <>
      <section className="shell pt-16 pb-24 md:pt-24 md:pb-36">
        <p className="label" data-intro>
          (About)
        </p>
        <h1
          className="mt-14 max-w-[15ch] text-[clamp(44px,6.6vw,112px)] leading-[0.98] font-normal tracking-[-0.05em] text-balance md:mt-20"
          data-intro
          style={{ '--delay': '120ms' }}
        >
          Ideas with <em className="font-serif tracking-[-0.02em]">conviction,</em> made with craft.
        </h1>

        <div className="grid-12 mt-20 gap-y-12 md:mt-32">
          <div className="col-span-12 md:col-span-5">
            <div className="relative aspect-[3/4] overflow-hidden bg-line" data-reveal="image">
              <Image
                src={portrait}
                alt={`Portrait of ${site.name}`}
                fill
                priority
                sizes="(min-width: 768px) 40vw, 100vw"
                placeholder="blur"
                className="object-cover grayscale"
              />
            </div>
          </div>

          <div className="col-span-12 md:col-span-6 md:col-start-7">
            <div
              className="space-y-6 text-[clamp(20px,1.9vw,28px)] leading-[1.32] tracking-[-0.02em]"
              data-reveal
            >
              {site.bio.map((paragraph) => {
                return <p key={paragraph.slice(0, 32)}>{paragraph}</p>;
              })}
            </div>

            <div className="mt-20 grid grid-cols-1 gap-12 sm:grid-cols-2">
              <div data-reveal>
                <h2 className="label border-b border-line pb-3">(Capabilities)</h2>
                <ul className="mt-3 space-y-1.5 text-[15px]">
                  {site.capabilities.map((item) => {
                    return <li key={item}>{item}</li>;
                  })}
                </ul>
              </div>
              <div data-reveal style={{ '--delay': '100ms' }}>
                <h2 className="label border-b border-line pb-3">(Details)</h2>
                <dl className="mt-3 space-y-1.5 text-[15px]">
                  {details.map((item) => {
                    return (
                      <div key={item.label} className="flex justify-between gap-4">
                        <dt className="text-mute">{item.label}</dt>
                        <dd>{item.value}</dd>
                      </div>
                    );
                  })}
                  <div className="flex justify-between gap-4">
                    <dt className="text-mute">Résumé</dt>
                    <dd>
                      {site.resumeUrl ? (
                        <a
                          href={site.resumeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-line"
                        >
                          Download PDF
                        </a>
                      ) : (
                        'On request'
                      )}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Clients />
    </>
  );
}

export default AboutPage;
