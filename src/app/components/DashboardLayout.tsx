'use client'; //esse é client side

import { useState, type ReactNode } from 'react';
import Sidebar from './Sidebar';

interface DashboardLayoutPropsI {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutPropsI) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <>
      <Sidebar isOpen={isOpen} onToggle={() => setIsOpen((prev) => !prev)} />
      <main
        className={`min-h-dvh transition-[margin-left] duration=300 p-6
    ${isOpen ? 'ml-64' : 'ml-16'}`}
      >
        {children}
      </main>
    </>
  );
}
