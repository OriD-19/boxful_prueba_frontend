'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/navigation';

import { useAuth } from '@/hooks/useAuth';

export default function DashboardNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();

  const navigationItems = [
    {
      href: '/orders/new',
      label: 'Crear Orden',
      isActive: pathname === '/orders/new',
    },
    {
      href: '/orders',
      label: 'Historial',
      isActive: pathname === '/orders',
    },
  ];

  return (
    <aside className="flex h-full min-h-screen w-full max-w-[248px] flex-col border-r border-border-soft  px-5 py-6">
      <div className="flex items-center gap-3 px-1">
        <Image src="/Iso.svg" alt="Logo" width={48} height={48} />
        <Image src="/Logo.svg" alt="Logo" width={82} height={82} />
      </div>

      <nav className="mt-10 flex flex-1 flex-col gap-2">
        <p className="px-2 text-xs font-semibold uppercase tracking-[0.18em]">
          Menú
        </p>
        {navigationItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={item.isActive ? 'page' : undefined}
            className={[
              'group flex items-center rounded-sm px-4 py-3 text-sm font-medium transition',
              item.isActive
                ? 'bg-accent text-white'
                : 'border-transparent hover:border-border-soft hover:bg-surface-muted hover:text-text-primary',
            ].join(' ')}
          >
            <span className={item.isActive ? 'flex h-8 w-8 items-center justify-center text-white transition group-hover:ring-border-soft' : 'flex h-8 w-8 items-center justify-center text-current transition group-hover:ring-border-soft'}>
              {item.label === 'Crear Orden' ? '+' : '≡'}
            </span>
            <span className={item.isActive ? 'text-white' : 'ml-3'}>{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
