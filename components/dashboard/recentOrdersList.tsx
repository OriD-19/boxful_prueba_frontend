import Link from 'next/link';

import type { Order } from '@/types/api';

interface RecentOrdersListProps {
  orders: Order[];
}

export default function RecentOrdersList({ orders }: RecentOrdersListProps) {
  return (
    <section className="border p-4 rounded">
      <h2 className="text-xl font-semibold mb-3">Recent orders</h2>
      {orders.length === 0 ? (
        <p>No recent orders yet.</p>
      ) : (
        <ul className="space-y-2">
          {orders.slice(0, 5).map((order) => (
            <li key={order.id} className="flex justify-between gap-3">
              <span>{order.id}</span>
              <span>{order.status}</span>
              <Link className="underline" href={`/orders/${order.id}`}>
                View
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
