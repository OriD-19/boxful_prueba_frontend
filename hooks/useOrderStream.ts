'use client';

import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';

import { subscribeToOrderEvents } from '@/lib/sse/orders-stream';

export function useOrderStream(enabled = true) {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const controller = new AbortController();

    subscribeToOrderEvents({
      signal: controller.signal,
      onEvent: () => {
        queryClient.invalidateQueries({ queryKey: ['orders'] });
      },
      onError: () => {
        queryClient.invalidateQueries({ queryKey: ['orders'] });
      },
    }).catch(() => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    });

    return () => controller.abort();
  }, [enabled, queryClient]);
}
