import { apiRequest } from '@/lib/api/client';
import type { User } from '@/types/api';

export const usersApi = {
  me: () => apiRequest<User>('/api/proxy/users/me'),
};
