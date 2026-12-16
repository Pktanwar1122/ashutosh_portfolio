import Link from 'next/link';

export const metadata = { title: 'Page not found' };

function NotFound() {
  return (
    <div className="shell flex flex-1 flex-col justify-center gap-6 py-24">
      <p className="text-[12px] text-mute">404</p>
      <h1 className="title">This page doesn’t exist.</h1>
      <Link href="/works/" className="link-hover text-[13px] text-accent">
        See the works →
      </Link>
    </div>
  );
}

export default NotFound;
