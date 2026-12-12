import site from '@/content/site';
import { formatIndex } from '@/lib/projects';
import SectionHead from './SectionHead';

// even grid of client names: every cell is the same size, names centred, hairline dividers
function Clients() {
  return (
    <section className="shell pb-32 md:pb-44">
      <SectionHead
        title="(Clients & collaborators)"
        aside={`${formatIndex(site.clients.length)} names`}
        className="mb-10 md:mb-14"
      />

      {/* gap-px over a line-coloured background draws the dividers between cells */}
      <ul className="grid grid-cols-2 gap-px border-y border-line bg-line sm:grid-cols-3 lg:grid-cols-4">
        {site.clients.map((name, i) => {
          return (
            <li
              key={name}
              className="group flex aspect-[2/1] items-center justify-center bg-paper px-4 text-center sm:aspect-[5/2]"
            >
              <span
                data-reveal
                style={{ '--delay': `${(i % 4) * 60}ms` }}
                className="text-[14px] font-medium tracking-[0.06em] uppercase transition-opacity duration-300 group-hover:opacity-50 md:text-[17px]"
              >
                {name}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default Clients;
