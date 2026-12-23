'use client';

import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';

interface LiveRegionContextValue {
  announce: (message: string) => void;
}

const LiveRegionContext = createContext<LiveRegionContextValue>({
  announce() {},
});

export function LiveRegionProvider({ children }: { children: ReactNode }) {
  const [announcement, setAnnouncement] = useState('');

  const announce = useCallback((message: string) => {
    setAnnouncement('');
    // Clear then set on next frame so screen readers reliably re-announce identical status updates.
    requestAnimationFrame(() => {
      setAnnouncement(message);
    });
  }, []);

  return (
    <LiveRegionContext.Provider value={{ announce }}>
      {children}
      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {announcement}
      </div>
    </LiveRegionContext.Provider>
  );
}

export function useAnnounce(): (message: string) => void {
  return useContext(LiveRegionContext).announce;
}
