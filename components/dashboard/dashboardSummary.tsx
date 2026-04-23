import type { User } from '@/types/api';

interface DashboardSummaryProps {
  user: User;
}

export default function DashboardSummary({ user }: DashboardSummaryProps) {
  return (
    <section className="border p-4 rounded">
      <h2 className="text-xl font-semibold">Summary</h2>
      <p>{user.firstName} {user.lastName}</p>
      <p>{user.email}</p>
      <p>Total amount to settle: {user.totalAmountToSettle}</p>
    </section>
  );
}
