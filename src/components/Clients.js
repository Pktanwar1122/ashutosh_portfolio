import { Fragment } from 'react';
import site from '@/content/site';

function Clients() {
  const names = site.clients.slice(0, -1);
  const last = site.clients.at(-1);

  return (
    <section className="shell pb-32 md:pb-44">
      <div className="relative">
        <span className="absolute inset-x-0 top-0 h-px origin-left bg-line" data-reveal="line" />
        <div className="grid-12 gap-y-6 pt-4">
          <h2 className="label col-span-12 md:col-span-3">(Clients & collaborators)</h2>
          <p
            className="col-span-12 text-[clamp(30px,4.2vw,68px)] leading-[1.06] tracking-[-0.04em] text-mute md:col-span-9 md:col-start-4"
            data-reveal
          >
            {names.map((name) => {
              return (
                <Fragment key={name}>
                  <span className="whitespace-nowrap text-ink transition-colors duration-300 hover:text-mute">
                    {name}
                  </span>
                  ,{' '}
                </Fragment>
              );
            })}
            <em className="font-serif">&amp;</em>{' '}
            <span className="whitespace-nowrap text-ink transition-colors duration-300 hover:text-mute">
              {last}
            </span>
            .
          </p>
        </div>
      </div>
    </section>
  );
}

export default Clients;
