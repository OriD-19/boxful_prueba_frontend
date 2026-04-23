import type { OrderStatus } from '@/types/api';

interface OrderStatusBadgeProps {
  status: OrderStatus;
}

export default function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  return <span className="border rounded px-2 py-1 text-xs font-semibold">{status}</span>;
}
