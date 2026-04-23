import Link from 'next/link';
import { useMemo, useState } from 'react';

import type { Order } from '@/types/api';

interface OrderListProps {
  orders: Order[];
}

interface RecipientNameParts {
  firstName: string;
  lastName: string;
}

function splitRecipientName(order: Order): RecipientNameParts {
  const fullName = order.recipientName?.trim();

  if (!fullName) {
    return {
      firstName: order.representativeFirstName ?? '-',
      lastName: order.representativeLastName ?? '-',
    };
  }

  const [firstName, ...lastNameParts] = fullName.split(/\s+/);

  return {
    firstName,
    lastName: lastNameParts.join(' ') || '-',
  };
}

function getTotalItems(order: Order) {
  const sourceItems = order.items ?? order.products ?? [];
  return sourceItems.reduce((total, item) => total + (item.quantity || 0), 0);
}

function formatCreatedAt(value?: string) {
  if (!value) {
    return '-';
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return '-';
  }

  return new Intl.DateTimeFormat('es-SV', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
}

function normalizeText(value?: string) {
  return (value ?? '').toLowerCase().trim();
}

function escapeCsvValue(value: string | number) {
  const normalized = String(value);

  if (normalized.includes('"')) {
    return `"${normalized.replace(/"/g, '""')}"`;
  }

  if (normalized.includes(',') || normalized.includes('\n')) {
    return `"${normalized}"`;
  }

  return normalized;
}

export default function OrderList({ orders }: OrderListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [createdAtDate, setCreatedAtDate] = useState('');

  const filteredOrders = useMemo(() => {
    const normalizedSearch = normalizeText(searchTerm);

    return orders.filter((order) => {
      const names = splitRecipientName(order);
      const searchableText = [
        order.id,
        names.firstName,
        names.lastName,
        order.department,
        order.municipality,
      ]
        .map((value) => normalizeText(value))
        .join(' ');

      const matchesSearch =
        normalizedSearch.length === 0 || searchableText.includes(normalizedSearch);

      let matchesDate = true;

      if (createdAtDate) {
        if (!order.createdAt) {
          matchesDate = false;
        } else {
          const orderDate = new Date(order.createdAt);
          matchesDate = !Number.isNaN(orderDate.getTime())
            && orderDate.toISOString().slice(0, 10) === createdAtDate;
        }
      }

      return matchesSearch && matchesDate;
    });
  }, [orders, searchTerm, createdAtDate]);

  if (orders.length === 0) {
    return <p className="ui-field-help">No hay órdenes registradas.</p>;
  }

  const exportToCsv = () => {
    if (filteredOrders.length === 0) {
      return;
    }

    const headers = [
      'No. de orden',
      'Nombre',
      'Apellidos',
      'Departamento',
      'Municipio',
      'Paquetes en orden',
      'Fecha de creacion',
    ];

    const rows = filteredOrders.map((order) => {
      const names = splitRecipientName(order);

      return [
        order.id,
        names.firstName,
        names.lastName,
        order.department ?? '-',
        order.municipality ?? '-',
        getTotalItems(order),
        formatCreatedAt(order.createdAt),
      ];
    });

    const csvContent = [headers, ...rows]
      .map((row) => row.map((value) => escapeCsvValue(value)).join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const dateSuffix = new Date().toISOString().slice(0, 10);

    link.href = url;
    link.setAttribute('download', `historial-ordenes-${dateSuffix}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="search"
          className="ui-input min-w-[220px] flex-1 sm:flex-none"
          placeholder="Buscar por orden, nombre o ubicación"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
        <input
          type="date"
          className="ui-input w-[180px]"
          value={createdAtDate}
          onChange={(event) => setCreatedAtDate(event.target.value)}
          aria-label="Filtrar por fecha de creación"
        />
        <button
          type="button"
          className="ui-action-secondary px-4 py-3"
          onClick={exportToCsv}
          disabled={filteredOrders.length === 0}
        >
          Descargar ordenes
        </button>
      </div>

      <div className="overflow-x-auto rounded-card border border-border-soft bg-surface shadow-panel">
        <table className="min-w-[1100px] table-auto text-sm text-text-primary">
          <thead className="bg-surface-muted text-left">
            <tr>
              <th className="px-4 py-3 font-semibold">No. de orden</th>
              <th className="px-4 py-3 font-semibold">Nombre</th>
              <th className="px-4 py-3 font-semibold">Apellidos</th>
              <th className="px-4 py-3 font-semibold">Departamento</th>
              <th className="px-4 py-3 font-semibold">Municipio</th>
              <th className="px-4 py-3 font-semibold">Paquetes en orden</th>
              <th className="px-4 py-3 font-semibold">Fecha de creación</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order) => {
              const names = splitRecipientName(order);
              const itemCount = getTotalItems(order);

              return (
                <tr key={order.id} className="border-t border-border-soft">
                  <td className="px-4 py-3">
                    <Link href={`/orders/${order.id}`} className="ui-link-accent">
                      {order.id}
                    </Link>
                  </td>
                  <td className="px-4 py-3">{names.firstName}</td>
                  <td className="px-4 py-3">{names.lastName}</td>
                  <td className="px-4 py-3">{order.department ?? '-'}</td>
                  <td className="px-4 py-3">{order.municipality ?? '-'}</td>
                  <td className="px-4 py-3">{itemCount}</td>
                  <td className="px-4 py-3">{formatCreatedAt(order.createdAt)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {filteredOrders.length === 0 ? (
        <p className="ui-field-help">No hay resultados para los filtros aplicados.</p>
      ) : null}
    </section>
  );
}
