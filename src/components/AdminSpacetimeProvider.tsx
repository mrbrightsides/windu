'use client';

import { createContext, useContext, ReactNode } from 'react';
import { useSpacetimeDB, type SpacetimeDBState } from '@/hooks/useSpacetimeDB';

const SpacetimeContext = createContext<SpacetimeDBState | null>(null);

export function AdminSpacetimeProvider({ children }: { children: ReactNode }): JSX.Element {
  const spacetimeState = useSpacetimeDB();

  return (
    <SpacetimeContext.Provider value={spacetimeState}>
      {children}
    </SpacetimeContext.Provider>
  );
}

export function useAdminSpacetime(): SpacetimeDBState {
  const context = useContext(SpacetimeContext);
  if (!context) {
    throw new Error('useAdminSpacetime harus digunakan di dalam AdminSpacetimeProvider');
  }
  return context;
}
