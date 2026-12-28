import type { ReactNode } from 'react';
import DashboardLayout from '../components/DashboardLayout';

/* 
passar children para um Client Component não transforma 
automaticamente esses filhos em Client Components. As 
páginas ainda podem ser renderizadas no servidor
*/

export default function Layout({ children }: { children: ReactNode }) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
