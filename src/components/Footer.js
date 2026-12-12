import site from '@/content/site';
import LocalTime from './LocalTime';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="shell bg-ink pt-24 pb-6 text-paper md:pt-36">
      <div className="grid-12 gap-y-10">
        <p className="col-span-12 text-[13px] text-paper/50 md:col-span-3">(Contact)</p>
        <div className="col-span-12 md:col-span-9 md:col-start-4" data-reveal>
          <p className="max-w-[18ch] text-[clamp(32px,4.4vw,64px)] leading-[1.02] tracking-[-0.035em] text-balance">
            Have a brand, campaign or idea that deserves{' '}
            <em className="font-serif">a stronger story?</em>
          </p>
          <a
            href={`mailto:${site.email}`}
            className="group mt-10 inline-flex items-center gap-4 font-serif text-[clamp(28px,3.6vw,52px)] italic"
          >
            <span className="link-line">{site.email}</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-500 ease-(--ease-out-expo) group-hover:translate-x-2 group-hover:-translate-y-2"
            >
              ↗
            </span>
          </a>
        </div>
      </div>

      <div className="grid-12 mt-24 gap-y-8 border-t border-paper/15 pt-6 text-[14px] md:mt-36">
        <div className="col-span-6 md:col-span-3">
          <p className="text-paper/50">Location</p>
          <p className="mt-2">{site.location}</p>
          <LocalTime className="mt-1 block text-paper/70" />
        </div>
        <div className="col-span-6 md:col-span-3">
          <p className="text-paper/50">Social</p>
          <ul className="mt-2 space-y-1">
            {site.socials.map((social) => {
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-line"
                  >
                    {social.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="col-span-6 md:col-span-3">
          <p className="text-paper/50">Résumé</p>
          {site.resumeUrl ? (
            <a
              href={site.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-line mt-2 inline-block"
            >
              Download PDF
            </a>
          ) : (
            <p className="mt-2">On request</p>
          )}
        </div>
        <div className="col-span-6 md:col-span-3 md:text-right">
          <p className="text-paper/50">Since {site.established}</p>
          <p className="mt-2">© {year}</p>
        </div>
      </div>

      {/* name rises letter by letter when scrolled into view */}
      <p
        aria-hidden="true"
        data-reveal="letters"
        className="mt-16 flex justify-between overflow-hidden pb-[0.04em] text-[13.2vw] leading-[0.8] font-medium tracking-[-0.06em] whitespace-nowrap text-paper/15 select-none"
      >
        {[...site.name].map((char, i) => {
          return (
            <span
              key={`${char}-${i}`}
              className="inline-block"
              style={{ '--delay': `${i * 35}ms` }}
            >
              {char === ' ' ? ' ' : char}
            </span>
          );
        })}
      </p>
    </footer>
  );
}

export default Footer;
