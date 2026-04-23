'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { useAuth } from '@/hooks/useAuth';

export default function DashboardNav() {
  const router = useRouter();
  const { logout } = useAuth();

  return (
    <header className="border-b p-4 flex items-center justify-between">
      <nav className="flex items-center gap-4">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/products">Products</Link>
        <Link href="/orders">Orders</Link>
        <Link href="/orders/new">Create order</Link>
      </nav>
      <button
        className="border px-3 py-1"
        onClick={async () => {
          await logout();
          router.push('/login');
        }}
      >
        Logout
      </button>
    </header>
  );
}
