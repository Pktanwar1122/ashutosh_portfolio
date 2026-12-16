import WorkStrip from '@/components/WorkStrip';
import site from '@/content/site';
import { getStripItems } from '@/lib/projects';

function HomePage() {
  return (
    <div className="flex flex-1 flex-col justify-between gap-16 pt-[14svh] pb-10">
      <h1 className="shell max-w-[62rem] text-[14px] leading-snug font-medium md:text-[16px]">
        <span className="text-accent">{site.statement.lead}</span> {site.statement.rest}
      </h1>
      <WorkStrip items={getStripItems()} />
    </div>
  );
}

export default HomePage;
