import Image from 'next/image';
import Link from 'next/link';

// endless sideways strip of work on the home page; pauses on hover.
// the list is rendered twice and the track slides by half its width, so the loop has no seam.
function WorkStrip({ items }) {
  const loop = [...items, ...items];

  return (
    <div className="marquee overflow-hidden" aria-label="Selected work">
      <ul
        className="marquee-track flex w-max gap-2"
        style={{ '--duration': `${items.length * 6}s` }}
      >
        {loop.map((item, i) => {
          const duplicate = i >= items.length;
          return (
            <li
              key={`${item.key}-${i}`}
              aria-hidden={duplicate || undefined}
              className="group shrink-0"
            >
              <Link href={item.href} tabIndex={duplicate ? -1 : undefined} className="block">
                <div
                  className="relative h-[34svh] max-h-[320px] min-h-[180px] overflow-hidden"
                  style={{ aspectRatio: `${item.image.width} / ${item.image.height}` }}
                >
                  <Image
                    src={item.image}
                    alt={duplicate ? '' : item.alt}
                    fill
                    sizes="(min-width: 768px) 25vw, 60vw"
                    priority={i < 4}
                    placeholder="blur"
                    className="object-cover transition-transform duration-700 ease-(--ease-out-expo) group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-2 text-[12px] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {item.title}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default WorkStrip;
