'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { ordersApi } from '@/lib/api/orders';
import type { OrderStatus } from '@/types/api';

interface OrderDetailProps {
  orderId: string;
}

export default function OrderDetail({ orderId }: OrderDetailProps) {
  const queryClient = useQueryClient();

  const orderQuery = useQuery({
    queryKey: ['order', orderId],
    queryFn: () => ordersApi.detail(orderId),
  });

  const statusMutation = useMutation({
    mutationFn: ({ status, actualAmountCollected }: { status: OrderStatus; actualAmountCollected?: number }) =>
      ordersApi.updateStatus(orderId, status, actualAmountCollected),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['order', orderId] });
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });

  if (orderQuery.isLoading) {
    return <p>Loading order...</p>;
  }

  if (orderQuery.isError || !orderQuery.data) {
    return <p>Unable to load order details.</p>;
  }

  const order = orderQuery.data;

  return (
    <div className="space-y-4">
      <div className="border p-4 rounded">
        <h1 className="text-2xl font-semibold">Order {order.id}</h1>
        <p>Status: {order.status}</p>
        <p>Recipient: {order.recipientName}</p>
        <p>Phone: {order.recipientPhone}</p>
        <p>Amount to settle: {order.amountToSettle ?? 0}</p>
      </div>

      <div className="border p-4 rounded space-y-2">
        <p className="font-medium">Update status</p>
        <div className="flex gap-2 flex-wrap">
          {(['PENDING', 'COLLECTED', 'DELIVERED', 'SETTLED'] as const).map((status) => (
            <button
              key={status}
              className="border px-3 py-1"
              onClick={() => statusMutation.mutate({ status })}
              disabled={statusMutation.isPending}
            >
              {status}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
