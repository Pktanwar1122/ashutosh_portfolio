// results in large figures: value on top, small grey label under it, three across
function Stats({ items }) {
  return (
    <dl className="mt-12 grid gap-y-10 border-t border-dashed border-line pt-8 sm:grid-cols-3 sm:gap-x-6">
      {items.map((stat) => {
        return (
          <div key={stat.label} data-reveal>
            <dt className="sr-only">{stat.label}</dt>
            <dd className="headline">{stat.value}</dd>
            <dd className="mt-3 text-mute">{stat.label}</dd>
          </div>
        );
      })}
    </dl>
  );
}

export default Stats;
