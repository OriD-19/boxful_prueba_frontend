'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { ordersApi } from '@/lib/api/orders';
import type { CreateOrderPayload, OrderStatus } from '@/types/api';

export function useOrders(page = 1, pageSize = 20) {
  const queryClient = useQueryClient();

  const ordersQuery = useQuery({
    queryKey: ['orders', page, pageSize],
    queryFn: () => ordersApi.list(page, pageSize),
  });

  const createMutation = useMutation({
    mutationFn: (payload: CreateOrderPayload) => ordersApi.create(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['orders'] }),
  });

  const statusMutation = useMutation({
    mutationFn: ({
      id,
      status,
      actualAmountCollected,
    }: {
      id: string;
      status: OrderStatus;
      actualAmountCollected?: number;
    }) => ordersApi.updateStatus(id, status, actualAmountCollected),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['order', variables.id] });
    },
  });

  return {
    ordersQuery,
    createMutation,
    statusMutation,
  };
}
