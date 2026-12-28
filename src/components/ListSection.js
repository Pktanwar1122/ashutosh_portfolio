import Link from 'next/link';

// profile list section: label in the middle column, dashed rows in the right column.
// each row is { name, detail?, end, href? }; rows with an href link to that page
function ListSection({ title, rows }) {
  return (
    <section
      className="mt-20 grid gap-4 lg:mt-24 lg:grid-cols-[1fr_0.9fr_1.25fr] lg:gap-x-10"
      aria-label={title}
    >
      <h2 className="font-semibold lg:col-start-2">{title}</h2>
      <ul className="lg:col-start-3">
        {rows.map((row) => {
          const cells = (
            <>
              <span>{row.name}</span>
              <span className="col-span-2 row-start-2 text-mute sm:col-span-1 sm:row-start-auto sm:text-fg">
                {row.detail}
              </span>
              <span className="col-start-2 row-start-1 text-right sm:col-start-auto sm:row-start-auto">
                {row.end}
              </span>
            </>
          );
          const rowClass =
            'row grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-5 font-semibold sm:grid-cols-[1fr_auto_6.5rem]';
          return (
            <li key={row.name}>
              {row.href ? (
                <Link href={row.href} className={`${rowClass} link-hover`}>
                  {cells}
                </Link>
              ) : (
                <div className={rowClass}>{cells}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default ListSection;
