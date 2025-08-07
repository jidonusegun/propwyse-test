'use client';

import { useEffect, useState } from 'react';

interface ClockProps {
  format?: '12h' | '24h';
  showSeconds?: boolean;
}

export default function Clock({ format = '12h', showSeconds = true }: ClockProps) {
  const [time, setTime] = useState<string>('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        hour: 'numeric',
        minute: '2-digit',
        hour12: format === '12h',
      };
      
      if (showSeconds) {
        options.second = '2-digit';
      }
      
      setTime(now.toLocaleTimeString('en-US', options));
    };

    updateTime(); // Set initial time
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, [format, showSeconds]);

  if (!mounted) {
    return (
      <div className="inline-block w-24 h-8 bg-gray-200 animate-pulse rounded"></div>
    );
  }

  return (
    <time className="font-mono text-lg font-semibold">
      {time}
    </time>
  );
} 