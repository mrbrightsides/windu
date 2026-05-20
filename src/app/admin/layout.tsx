import { AdminSpacetimeProvider } from '@/components/AdminSpacetimeProvider';
import type { ReactNode } from 'react';

export default function AdminLayout({ children }: { children: ReactNode }): JSX.Element {
  return (
    <AdminSpacetimeProvider>
      {children}
    </AdminSpacetimeProvider>
  );
}
