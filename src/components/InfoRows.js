// hairline label / value rows used on the profile and contact pages
function InfoRows({ title, rows }) {
  return (
    <section className="mt-20" aria-label={title}>
      <h2 className="row pb-3 font-serif text-[32px] leading-none italic">{title}</h2>
      <dl>
        {rows.map((row) => {
          return (
            <div
              key={row.label}
              className="row grid grid-cols-[1fr_auto] items-baseline gap-6 py-4"
            >
              <dt className="label text-mute">{row.label}</dt>
              <dd className="text-right">{row.value}</dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}

export default InfoRows;
