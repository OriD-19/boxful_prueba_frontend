import Link from 'next/link';

import type { Order } from '@/types/api';
import OrderStatusBadge from '@/components/orders/orderStatusBadge';

interface OrderListProps {
  orders: Order[];
}

export default function OrderList({ orders }: OrderListProps) {
  if (orders.length === 0) {
    return <p>No orders found.</p>;
  }

  return (
    <ul className="space-y-3">
      {orders.map((order) => (
        <li key={order.id} className="border rounded p-3 flex items-center justify-between gap-3">
          <div>
            <p className="font-medium">{order.recipientName}</p>
            <p className="text-sm text-gray-600">{order.recipientPhone}</p>
          </div>
          <OrderStatusBadge status={order.status} />
          <Link href={`/orders/${order.id}`} className="underline">
            Details
          </Link>
        </li>
      ))}
    </ul>
  );
}
