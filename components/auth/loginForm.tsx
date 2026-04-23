'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { useAuth } from '@/hooks/useAuth';
import { type LoginSchema, loginSchema } from '@/lib/validation/auth';
import { FormError, FormInput, SubmitButton } from '@/components/ui/form';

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

      <FormInput
        id="email"
        label="Email"
        type="email"
        error={errors.email?.message}
        {...register('email')}
      />

      <FormInput
        id="password"
        label="Password"
        type="password"
        error={errors.password?.message}
        {...register('password')}
      />

      <FormError message={submitError} />

      <SubmitButton loading={isSubmitting} loadingLabel="Signing in...">
        Sign in
      </SubmitButton>
    </form>
  );
}
