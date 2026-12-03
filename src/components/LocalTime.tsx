import { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';

function formatTime() {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: PROFILE.timezone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date());
}

export default function LocalTime({ className = '' }: { className?: string }) {
  const [time, setTime] = useState(formatTime);

  useEffect(() => {
    const timer = window.setInterval(() => setTime(formatTime()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className={className}>
      {time} IST
    </span>
  );
}
