import { fetchEventSource } from '@microsoft/fetch-event-source';

import type { OrderEvent } from '@/types/api';

interface SubscribeOptions {
  onEvent: (event: OrderEvent) => void;
  onError?: (error: unknown) => void;
  signal: AbortSignal;
}

export async function subscribeToOrderEvents({ onEvent, onError, signal }: SubscribeOptions) {
  await fetchEventSource('/api/sse/orders', {
    method: 'GET',
    signal,
    onmessage(event) {
      if (!event.data) {
        return;
      }

      try {
        const parsed = JSON.parse(event.data) as OrderEvent;
        onEvent(parsed);
      } catch (error) {
        onError?.(error);
      }
    },
    onerror(error) {
      onError?.(error);
      throw error;
    },
  });
}
