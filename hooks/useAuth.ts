import { useAuthContext } from '@/contexts/authContext';

export function useAuth() {
  return useAuthContext();
}
