import { apiRequest } from '@/lib/api/client';
import type { Product, ProductPayload } from '@/types/api';

export const productsApi = {
  list: () => apiRequest<Product[]>('/api/proxy/products'),

  create: (payload: ProductPayload) =>
    apiRequest<Product>('/api/proxy/products', {
      method: 'POST',
      body: payload,
    }),

  update: (id: string, payload: ProductPayload) =>
    apiRequest<Product>(`/api/proxy/products/${id}`, {
      method: 'PATCH',
      body: payload,
    }),

  remove: (id: string) =>
    apiRequest<void>(`/api/proxy/products/${id}`, {
      method: 'DELETE',
    }),
};
