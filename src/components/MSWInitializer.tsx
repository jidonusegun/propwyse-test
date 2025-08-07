'use client';

import { useEffect } from 'react';

export default function MSWInitializer() {
  useEffect(() => {    
    // Enable MSW in development mode or when explicitly enabled
    if (process.env.NODE_ENV === 'development' || process.env.NEXT_PUBLIC_API_MOCKING === 'enabled') {
      
      // Start MSW immediately
      const startMSW = async () => {
        try {
          const { startMock } = await import('../mocks/startMock');
          await startMock();
        } catch (error) {
          console.error('MSWInitializer: Failed to start MSW:', error);
        }
      };
      
      startMSW();
    } else {
      console.error('MSWInitializer: MSW not enabled - not in development mode and NEXT_PUBLIC_API_MOCKING not set');
    }
  }, []);

  return null;
}