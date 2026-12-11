'use client';

import { useEffect, useState } from 'react';

function formatTime(timeZone) {
  return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone }).format(
    new Date(),
  );
}

// current hh:mm in a time zone, refreshed every 15s
function useLocalTime(timeZone) {
  const [time, setTime] = useState(null);

  useEffect(() => {
    function tick() {
      setTime(formatTime(timeZone));
    }
    tick();
    const timer = setInterval(tick, 15_000);
    return () => clearInterval(timer);
  }, [timeZone]);

  return time;
}

export default useLocalTime;
