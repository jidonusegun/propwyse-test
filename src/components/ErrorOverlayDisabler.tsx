'use client';

import { useEffect } from 'react';

export default function ErrorOverlayDisabler() {
  useEffect(() => {
    // Disable Next.js error overlay
    const disableErrorOverlay = () => {
      // Remove error overlay elements
      const errorOverlays = document.querySelectorAll(
        '[data-nextjs-dialog-overlay], [data-nextjs-toast], #__next-build-watcher, #__next-prerender-indicator, .nextjs-toast-errors-parent'
      );
      
      errorOverlays.forEach((element) => {
        if (element instanceof HTMLElement) {
          element.style.display = 'none';
        }
      });

      // Override console.error to prevent error overlay
      const originalConsoleError = console.error;
      console.error = (...args) => {
        // Still log errors to console but don't show overlay
        originalConsoleError.apply(console, args);
      };

      // Remove any existing error overlay styles
      const style = document.createElement('style');
      style.textContent = `
        [data-nextjs-dialog-overlay],
        [data-nextjs-toast],
        #__next-build-watcher,
        #__next-prerender-indicator,
        .nextjs-toast-errors-parent {
          display: none !important;
          visibility: hidden !important;
          opacity: 0 !important;
          pointer-events: none !important;
        }
      `;
      document.head.appendChild(style);
    };

    // Run immediately
    disableErrorOverlay();

    // Also run after a short delay to catch any late-loading overlays
    const timer = setTimeout(disableErrorOverlay, 1000);

    // Set up a mutation observer to catch dynamically added overlays
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'childList') {
          mutation.addedNodes.forEach((node) => {
            if (node instanceof HTMLElement) {
              if (
                node.hasAttribute('data-nextjs-dialog-overlay') ||
                node.hasAttribute('data-nextjs-toast') ||
                node.id === '__next-build-watcher' ||
                node.id === '__next-prerender-indicator' ||
                node.classList.contains('nextjs-toast-errors-parent')
              ) {
                node.style.display = 'none';
              }
            }
          });
        }
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return null;
} 