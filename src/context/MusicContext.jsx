import { createContext, useCallback, useContext, useState } from 'react';

const MusicContext = createContext(null);

export function MusicProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  const openMusicDrawer = useCallback(() => setIsOpen(true), []);
  const closeMusicDrawer = useCallback(() => setIsOpen(false), []);

  return (
    <MusicContext.Provider value={{ isOpen, openMusicDrawer, closeMusicDrawer }}>
      {children}
    </MusicContext.Provider>
  );
}

export function useMusicModal() {
  const ctx = useContext(MusicContext);
  if (!ctx) {
    throw new Error('useMusicModal must be used inside a MusicProvider');
  }
  return ctx;
}
