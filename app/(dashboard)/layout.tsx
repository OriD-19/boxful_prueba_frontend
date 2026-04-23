import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import DashboardNav from '@/components/layout/dashboardNav';
import Header from '@/components/layout/header';
import { ACCESS_TOKEN_COOKIE } from '@/lib/auth/cookies';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(ACCESS_TOKEN_COOKIE)?.value;

  if (!accessToken) {
    redirect('/login');
  }

  return (
    <div className="ui-page flex min-h-screen bg-page">
      <DashboardNav />
      <main className="min-w-0 flex-1 p-4 md:p-6">
        <Header />
        {children}
      </main>
    </div>
  );
}
