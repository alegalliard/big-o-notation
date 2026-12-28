'use client';

import Link from 'next/link';
import { Home, Icon, PanelLeftClose, PanelLeftOpen } from 'lucide-react';

const menuItems = [{ label: 'Início', href: '/', icon: Home }];

interface SidebarPropsI {
  isOpen: boolean;
  onToggle: () => void
}

export default function Sidebar({
  isOpen,
  onToggle
}: SidebarPropsI) {

  return (
    <aside
      className={`
        fixed left-0 top-0 z-50 h-dvh
        bg-slate-900 text-white
        transition-[width] duration-300
        ease-in-out overflow-hidden
        ${isOpen ? 'w-64' : 'w-16'}
    `}
    >
      <div className='flex h16 items-center justify-end px-4'>
        <button
          type='button'
          onClick={() => onToggle()}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Recolher menu' : 'Expandir menu'}
          className='rounded p-1 hover:bg-slate-700'
        >
          {isOpen ? <PanelLeftClose /> : <PanelLeftOpen />}
        </button>
      </div>

      <nav aria-label='Menu principal'>
        {menuItems.map(({ label, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            aria-label={label}
            title={!isOpen ? label : undefined}
            className='
          flex h-12 items-center gap-4 px-5
          whitespace-nowrap hover:bg-slate-800
          transition-colors'
          >
            <Icon size={24} className='shrink-0' />
            {isOpen && <span>{label}</span>}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
