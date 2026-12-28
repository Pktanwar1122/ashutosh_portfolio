// results in large figures, three across: value on top, grey label under it.
// the highlighted figure (growth % or combined views) sits on the lime block; values count up on reveal
function Stats({ items }) {
  return (
    <dl className="mt-12 grid gap-y-8 border-t border-dashed border-line pt-8 sm:grid-cols-3 sm:gap-x-6">
      {items.map((stat) => {
        return (
          <div key={stat.label} data-reveal className="flex flex-col-reverse">
            <dt className="mt-3 text-mute">{stat.label}</dt>
            <dd className="headline">
              <span
                data-count={stat.value}
                className={stat.highlight ? 'highlight text-fg' : undefined}
              >
                {stat.value}
              </span>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

export default Stats;
