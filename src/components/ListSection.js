// profile list section: label in the middle column, dashed rows in the right column.
// each row is [name, detail, end]; the detail sits centred and may be empty
function ListSection({ title, rows }) {
  return (
    <section
      className="mt-20 grid gap-4 lg:mt-24 lg:grid-cols-[1fr_0.9fr_1.25fr] lg:gap-x-10"
      aria-label={title}
    >
      <h2 className="font-semibold lg:col-start-2">{title}</h2>
      <ul className="lg:col-start-3">
        {rows.map(([name, detail, end]) => {
          return (
            <li
              key={name}
              className="row grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-5 font-semibold sm:grid-cols-[1fr_1fr_6.5rem] lg:first:pt-0"
            >
              <span>{name}</span>
              <span className="col-span-2 row-start-2 text-mute sm:col-span-1 sm:row-start-auto sm:text-center sm:text-fg">
                {detail}
              </span>
              <span className="col-start-2 row-start-1 text-right sm:col-start-auto sm:row-start-auto">
                {end}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default ListSection;
