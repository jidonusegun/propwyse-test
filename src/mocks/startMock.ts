import { useEffect } from 'react';

export async function startMock() {
    if (typeof window === 'undefined') {
        return;
    }

    try {
        const { worker } = await import('./browser');
        
        // Check if service worker is already registered
        if ('serviceWorker' in navigator) {
            const registration = await navigator.serviceWorker.getRegistration();
        }
        
        await worker.start({
            onUnhandledRequest: 'bypass', // Don't warn about unhandled requests
            serviceWorker: {
                url: '/mockServiceWorker.js',
            },
        });
    } catch (error) {
        console.error('MSW: Failed to start worker:', error);
        // Try alternative approach
        try {
            const { worker } = await import('./browser');
            await worker.start();
        } catch (altError) {
            console.error('MSW: Alternative initialization also failed:', altError);
        }
    }
}