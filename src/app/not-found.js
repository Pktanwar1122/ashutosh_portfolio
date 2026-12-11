import Link from 'next/link';

export const metadata = { title: 'Page not found' };

function NotFound() {
  return (
    <section className="shell flex min-h-[80svh] flex-col justify-end pt-36 pb-24">
      <p className="label">(404)</p>
      <h1 className="mt-8 text-[clamp(48px,8vw,140px)] leading-[0.9] font-normal tracking-[-0.055em]">
        This page <em className="font-serif tracking-[-0.02em]">doesn’t exist.</em>
      </h1>
      <Link href="/" className="link-line mt-12 self-start text-[18px]">
        Back to the work ↗
      </Link>
    </section>
  );
}

export default NotFound;
