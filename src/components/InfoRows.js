// dashed label / value rows used on the profile and contact pages
function InfoRows({ title, rows }) {
  return (
    <section className="mt-20" aria-label={title}>
      <h2 className="row pb-3 text-mute">{title}</h2>
      <dl>
        {rows.map((row) => {
          return (
            <div key={row.label} className="row grid grid-cols-[1fr_auto] gap-6 py-4">
              <dt>{row.label}</dt>
              <dd className="text-right text-mute">{row.value}</dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}

export default InfoRows;
