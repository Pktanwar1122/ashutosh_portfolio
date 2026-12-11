'use client';

import useLocalTime from '@/hooks/useLocalTime';
import site from '@/content/site';

function LocalTime({ className = '' }) {
  const time = useLocalTime(site.timeZone);

  return (
    <span className={className}>
      <time className="tabular-nums" suppressHydrationWarning>
        {time ?? '--:--'}
      </time>{' '}
      IST
    </span>
  );
}

export default LocalTime;
