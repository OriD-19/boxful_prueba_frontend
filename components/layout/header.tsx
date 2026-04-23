'use client';

import Image from 'next/image';
import { useMemo } from 'react';
import { usePathname } from 'next/navigation';

import { useCurrentUser } from '@/hooks/useCurrentUser';

function getPageTitle(pathname: string) {
  if (pathname === '/dashboard') return 'Dashboard';
  if (pathname === '/orders') return 'Mis envios';
  if (pathname === '/orders/new') return 'Crear orden';
  if (pathname.startsWith('/orders/')) return 'Detalle de orden';
  if (pathname === '/products') return 'Productos';

  return 'Boxful';
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
}

const Header = () => {
  const pathname = usePathname();
  const { data: user } = useCurrentUser();
  const amountToSettle = user?.totalAmountToSettle ?? 0;

  const pageTitle = useMemo(() => getPageTitle(pathname), [pathname]);
  const fullName = `${user?.firstName ?? ''} ${user?.lastName ?? ''}`.trim() || '{Tunombre}';

  return (
    <header className="mb-5 flex items-center justify-between gap-4">
      <h1 className="text-3xl font-bold text-text-primary">{pageTitle}</h1>

      <div className="flex items-center gap-3">
        <span
          className="inline-flex items-center rounded-md px-3 py-2 text-sm font-semibold"
          style={{ backgroundColor: '#E1E9E8', color: '#1A5656' }}
        >
        <Image src="/wallet.svg" alt="Wallet Icon" width={16} height={16} className="mr-1" />            
          Monto a liquidar {formatCurrency(amountToSettle)}
        </span>
        <span className="text-2xl text-text-primary">{fullName}</span>
      </div>
    </header>
  );
};

export default Header;