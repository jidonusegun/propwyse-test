# Next.js Hydration Issues Guide

## What is Hydration?

Hydration is the process where React attaches event listeners to the server-rendered HTML, making it interactive. Hydration mismatches occur when the server-rendered HTML doesn't match what the client would render.

## Common Causes of Hydration Mismatches

### 1. **Date/Time Functions**
```tsx
// This causes hydration mismatch
const time = new Date().toLocaleTimeString();

// Fix: Use ClientOnly component
<ClientOnly>
  <div>{new Date().toLocaleTimeString()}</div>
</ClientOnly>
```

### 2. **Random Values**
```tsx
// This causes hydration mismatch
const random = Math.random();

// Fix: Generate on client-side only
const [random, setRandom] = useState(null);
useEffect(() => {
  setRandom(Math.random());
}, []);
```

### 3. **Browser APIs**
```tsx
// This causes hydration mismatch
const isBrowser = typeof window !== 'undefined';

// Fix: Use ClientOnly or check after mount
const [isBrowser, setIsBrowser] = useState(false);
useEffect(() => {
  setIsBrowser(true);
}, []);
```

### 4. **User Locale Differences**
```tsx
// Server and client might have different locales
const formatted = new Intl.DateTimeFormat().format(date);

// Fix: Ensure consistent locale
const formatted = new Intl.DateTimeFormat('en-US').format(date);
```

## Solutions

### Solution 1: ClientOnly Component
```tsx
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

  if (!mounted) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
```

### Solution 2: Manual useEffect + useState
```tsx
'use client';

import { useEffect, useState } from 'react';

export default function MyComponent() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div>Loading...</div>;
  }

  return <div>{new Date().toLocaleTimeString()}</div>;
}
```

### Solution 3: suppressHydrationWarning
```tsx
// Use sparingly and only for non-critical content
<div suppressHydrationWarning>
  {typeof window !== 'undefined' ? 'Browser' : 'Server'}
</div>
```

## Best Practices

1. **Always use ClientOnly for browser-dependent components**
2. **Provide meaningful fallbacks for better UX**
3. **Use suppressHydrationWarning sparingly**
4. **Test with JavaScript disabled**
5. **Use React DevTools to identify issues**

## Debugging Hydration Issues

1. **Check browser console** for hydration warnings
2. **Use React DevTools** to identify mismatched components
3. **Test with JavaScript disabled** to see server-rendered content
4. **Look for dynamic content** that changes between server and client

## Common Patterns to Avoid

```tsx
// Don't do this
if (typeof window !== 'undefined') {
  return <div>Browser content</div>;
}
return <div>Server content</div>;

// Do this instead
const [isBrowser, setIsBrowser] = useState(false);
useEffect(() => {
  setIsBrowser(true);
}, []);

if (!isBrowser) {
  return <div>Loading...</div>;
}
return <div>Browser content</div>;
```

## Testing Your Fixes

1. Run the development server: `npm run dev`
2. Open browser console and look for hydration warnings
3. Refresh the page multiple times
4. Test with different browsers/devices
5. Check if the issue persists in production build

## Additional Resources

- [Next.js Hydration Documentation](https://nextjs.org/docs/messages/react-hydration-error)
- [React Hydration Guide](https://react.dev/reference/react-dom/hydrate)
- [Common SSR Issues](https://nextjs.org/docs/advanced-features/ssr) 