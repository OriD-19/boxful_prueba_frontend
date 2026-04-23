import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import DashboardNav from '@/components/layout/dashboardNav';
import { ACCESS_TOKEN_COOKIE } from '@/lib/auth/cookies';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(ACCESS_TOKEN_COOKIE)?.value;

  if (!accessToken) {
    redirect('/login');
  }

  return (
    <div className="min-h-screen">
      <DashboardNav />
      <main className="p-6">{children}</main>
    </div>
  );
}
