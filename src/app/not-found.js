import Link from 'next/link';
import Headline from '@/components/Headline';

export const metadata = { title: 'Page not found' };

function NotFound() {
  return (
    <div className="shell flex flex-1 flex-col gap-8 pt-10 pb-24 md:pt-6">
      <p className="text-mute">404</p>
      <Headline lines={['This Page', 'Doesn’t *Exist*.']} />
      <Link href="/" className="link-hover underline underline-offset-4">
        Back to the work
      </Link>
    </div>
  );
}

export default NotFound;
