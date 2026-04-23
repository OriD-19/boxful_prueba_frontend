import { apiRequest } from '@/lib/api/client';
import type { CreateOrderPayload, Order, OrderListResponse, OrderStatus } from '@/types/api';

export const ordersApi = {
  list: (page = 1, pageSize = 20) =>
    apiRequest<OrderListResponse>(`/api/proxy/orders?page=${page}&pageSize=${pageSize}`),

  detail: (id: string) => apiRequest<Order>(`/api/proxy/orders/${id}`),

  create: (payload: CreateOrderPayload) =>
    apiRequest<Order>('/api/proxy/orders', {
      method: 'POST',
      body: payload,
    }),

  updateStatus: (id: string, status: OrderStatus, actualAmountCollected?: number) =>
    apiRequest<Order>(`/api/proxy/orders/${id}/status`, {
      method: 'PATCH',
      body: {
        status,
        actualAmountCollected,
      },
    }),
};
