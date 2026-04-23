import type { Order } from '@/types/api';

interface OrderStatsCardsProps {
  orders: Order[];
}

export default function OrderStatsCards({ orders }: OrderStatsCardsProps) {
  const counts = orders.reduce(
    (acc, order) => {
      acc[order.status] += 1;
      return acc;
    },
    {
      PENDING: 0,
      COLLECTED: 0,
      DELIVERED: 0,
      SETTLED: 0,
    }
  );

  return (
    <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {Object.entries(counts).map(([status, value]) => (
        <div key={status} className="border rounded p-3">
          <p className="text-sm text-gray-600">{status}</p>
          <p className="text-lg font-semibold">{value}</p>
        </div>
      ))}
    </section>
  );
}
