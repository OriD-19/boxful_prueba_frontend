'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { useAuth } from '@/hooks/useAuth';

export default function DashboardNav() {
  const router = useRouter();
  const { logout } = useAuth();

  return (
    <header className="flex items-center justify-between border-b border-border-soft bg-surface px-4 py-4 shadow-[0_1px_0_rgba(15,23,42,0.03)]">
      <nav className="flex items-center gap-4">
        <Link href="/dashboard" className="ui-link-accent">
          Tablero
        </Link>
        <Link href="/orders/new" className="ui-link-accent">
          Crear envío
        </Link>
        <Link href="/orders" className="ui-link-accent">
          Historial
        </Link>
      </nav>
      <button
        className="ui-action px-3 py-1 text-sm"
        onClick={async () => {
          await logout();
          router.push('/login');
        }}
      >
        Cerrar sesión
      </button>
    </header>
  );
}
