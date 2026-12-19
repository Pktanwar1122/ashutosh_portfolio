import Image from 'next/image';
import Link from 'next/link';

// three-column grid of stills: numbered label, image, serif title and a quiet line under it
function WorkGrid({ items }) {
  return (
    <section className="shell mt-32" aria-labelledby="stills-title">
      <div className="row mb-8 flex items-baseline justify-between pb-3">
        <h2 id="stills-title" className="font-serif text-[clamp(32px,3.4vw,48px)] leading-none">
          Selected <em className="text-accent">stills</em>
        </h2>
        <span className="label text-mute">{String(items.length).padStart(2, '0')} frames</span>
      </div>
      <ul className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => {
          return (
            <li key={item.key} data-reveal>
              <Link href={item.href} className="group block">
                <span className="label mb-2 block text-mute">{String(i + 1).padStart(2, '0')}</span>
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-line/50">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    placeholder="blur"
                    className="object-cover transition-transform duration-1000 ease-(--ease-out-expo) group-hover:scale-[1.04]"
                  />
                </div>
                <h3 className="mt-4 font-serif text-[26px] leading-tight transition-colors group-hover:text-accent">
                  {item.title}
                </h3>
                <p className="label mt-1 text-mute">{item.subtitle}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default WorkGrid;
