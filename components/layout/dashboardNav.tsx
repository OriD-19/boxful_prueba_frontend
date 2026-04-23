'use client';

import Link from 'next/link';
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
      isActive: pathname === '/orders' || pathname.startsWith('/orders/'),
    },
  ];

  return (
    <aside className="flex h-full min-h-screen w-full max-w-[248px] flex-col border-r border-border-soft bg-surface px-5 py-6">
      <div className="flex items-center gap-3 px-1">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-sm font-semibold text-accent">
          B
        </div>
        <div>
          <p className="text-lg font-semibold tracking-tight text-text-primary">Boxful</p>
          <p className="text-xs text-text-secondary">Panel de control</p>
        </div>
      </div>

      <nav className="mt-10 flex flex-1 flex-col gap-2">
        <p className="px-2 text-xs font-semibold uppercase tracking-[0.18em] text-text-secondary">
          Menú
        </p>
        {navigationItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={item.isActive ? 'page' : undefined}
            className={[
              'group flex items-center rounded-2xl border px-4 py-3 text-sm font-medium transition',
              item.isActive
                ? 'border-accent bg-accent/10 text-accent shadow-[0_10px_24px_rgba(46,73,206,0.12)]'
                : 'border-transparent text-text-secondary hover:border-border-soft hover:bg-surface-muted hover:text-text-primary',
            ].join(' ')}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/70 text-current shadow-sm ring-1 ring-border-soft/60 transition group-hover:ring-border-soft">
              {item.label === 'Crear Orden' ? '+' : '≡'}
            </span>
            <span className="ml-3">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="pt-4">
        <button
          className="ui-action w-full px-4 py-3 text-sm"
          onClick={async () => {
            await logout();
            router.push('/login');
          }}
        >
          Cerrar sesión
        </button>
      </div>
    </aside>
  );
}
