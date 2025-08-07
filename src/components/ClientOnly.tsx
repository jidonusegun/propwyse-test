'use client';

import { useEffect, useState } from 'react';

interface ClientOnlyProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export default function ClientOnly({ children, fallback = null }: ClientOnlyProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Return fallback during SSR and initial render
  if (!mounted) {
    return <>{fallback}</>;
  }

  // Only render children after component has mounted on client
  return <>{children}</>;
} 