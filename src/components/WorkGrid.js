import Image from 'next/image';
import Link from 'next/link';

// five-column grid (two rows of five covers) of square stills, each with a bold title and a grey line under it
function WorkGrid({ items }) {
  return (
    <section className="shell mt-28" aria-label="Selected stills">
      <ul className="grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
        {items.map((item) => {
          return (
            <li key={item.key} data-reveal>
              <Link href={item.href} className="group block">
                <div className="relative aspect-square overflow-hidden bg-line/40">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
                    placeholder="blur"
                    className="object-cover transition-transform duration-1000 ease-(--ease-out-expo) group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mt-3 text-[17px] font-bold tracking-[-0.03em]">{item.title}</h3>
                <p className="text-[14px] text-mute">{item.subtitle}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default WorkGrid;
