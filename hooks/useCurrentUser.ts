'use client';

import { useQuery } from '@tanstack/react-query';

import { usersApi } from '@/lib/api/users';

export function useCurrentUser() {
  return useQuery({
    queryKey: ['me'],
    queryFn: usersApi.me,
  });
}
