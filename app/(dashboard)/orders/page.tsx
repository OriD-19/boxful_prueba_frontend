'use client';

import Link from 'next/link';
import { useState } from 'react';

import OrderList from '@/components/orders/orderList';
import { useOrders } from '@/hooks/useOrders';
import { useOrderStream } from '@/hooks/useOrderStream';

export default function OrdersPage() {
  const [page, setPage] = useState(1);
  const pageSize = 20;

  const { ordersQuery } = useOrders(page, pageSize);

  useOrderStream(true);

  if (ordersQuery.isLoading) {
    return <p>Loading orders...</p>;
  }

  const response = ordersQuery.data;

  if (!response) {
    return <p>Unable to load orders.</p>;
  }

  const totalPages = Math.max(1, Math.ceil(response.total / response.pageSize));

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Orders</h1>
        <Link href="/orders/new" className="border px-3 py-1">Create order</Link>
      </div>

      <OrderList orders={response.data} />

      <div className="flex gap-2">
        <button className="border px-3 py-1" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
          Previous
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button
          className="border px-3 py-1"
          disabled={page >= totalPages}
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </button>
      </div>
    </section>
  );
}
