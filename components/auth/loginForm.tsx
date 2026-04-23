'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { useAuth } from '@/hooks/useAuth';
import { type LoginSchema, loginSchema } from '@/lib/validation/auth';

export default function LoginForm() {
  const router = useRouter();
  const { login } = useAuth();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null);
    try {
      await login(values);
      router.push('/dashboard');
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Login failed');
    }
  });

  return (
    <form onSubmit={onSubmit} className="space-y-4 max-w-md">
      <h1 className="text-2xl font-semibold">Login</h1>

      <div>
        <label htmlFor="email">Email</label>
        <input id="email" type="email" {...register('email')} className="border p-2 w-full" />
        {errors.email && <p className="text-red-600 text-sm">{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="password">Password</label>
        <input id="password" type="password" {...register('password')} className="border p-2 w-full" />
        {errors.password && <p className="text-red-600 text-sm">{errors.password.message}</p>}
      </div>

      {submitError && <p className="text-red-600 text-sm">{submitError}</p>}

      <button type="submit" disabled={isSubmitting} className="border px-4 py-2">
        {isSubmitting ? 'Signing in...' : 'Sign in'}
      </button>
    </form>
  );
}
