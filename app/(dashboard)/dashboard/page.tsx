'use client';

import DashboardSummary from '@/components/dashboard/dashboardSummary';
import OrderStatsCards from '@/components/dashboard/orderStatsCards';
import RecentOrdersList from '@/components/dashboard/recentOrdersList';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useOrders } from '@/hooks/useOrders';
import { useOrderStream } from '@/hooks/useOrderStream';

export default function DashboardPage() {
  const userQuery = useCurrentUser();
  const { ordersQuery } = useOrders(1, 20);

  useOrderStream(true);

  if (userQuery.isLoading || ordersQuery.isLoading) {
    return <p>Loading dashboard...</p>;
  }

  if (!userQuery.data) {
    return <p>Unable to load user data.</p>;
  }

  const orders = ordersQuery.data?.data ?? [];

  return (
    <section className="space-y-4">
      <DashboardSummary user={userQuery.data} />
      <OrderStatsCards orders={orders} />
      <RecentOrdersList orders={orders} />
    </section>
  );
}
