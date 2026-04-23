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
    return <p className="ui-field-help">Cargando órdenes...</p>;
  }

  const response = ordersQuery.data;

  if (!response) {
    return <p className="ui-field-help">No se pudieron cargar las órdenes.</p>;
  }

  const totalPages = Math.max(1, Math.ceil(response.total / response.pageSize));

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="ui-section-title">Órdenes</h1>
        <Link href="/orders/new" className="ui-action px-3 py-1">
          Crear envío
        </Link>
      </div>

      <OrderList orders={response.data} />

      <div className="flex gap-2">
        <button className="ui-action-secondary px-3 py-1" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
          Anterior
        </button>
        <span className="ui-field-help">
          Página {page} de {totalPages}
        </span>
        <button
          className="ui-action-secondary px-3 py-1"
          disabled={page >= totalPages}
          onClick={() => setPage((p) => p + 1)}
        >
          Siguiente
        </button>
      </div>
    </section>
  );
}
