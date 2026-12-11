'use client';

import { usePathname } from 'next/navigation';
import useReveal from '@/hooks/useReveal';

// mounted once in the root layout; re-scans for [data-reveal] on every route change
function RevealObserver() {
  const pathname = usePathname();
  useReveal(pathname);
  return null;
}

export default RevealObserver;
