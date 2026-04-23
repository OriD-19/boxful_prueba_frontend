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
      router.push('/orders/new');
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'No se pudo iniciar sesión');
    }
  });

  return (
    <form onSubmit={onSubmit} className="space-y-4 flex flex-col">
      <FormInput
        id="email"
        label="Correo electrónico"
        type="email"
        autoComplete="email"
        placeholder="Ingresa tu correo"
        error={errors.email?.message}
        {...register('email')}
      />

      <FormInput
        id="password"
        label="Contraseña"
        type="password"
        autoComplete="current-password"
        placeholder="Ingresa tu contraseña"
        error={errors.password?.message}
        {...register('password')}
      />

      <FormError message={submitError} />

        {/* Separator between inputs and submit */}
        <div className="border-t border-border-soft my-4" />

      <SubmitButton loading={isSubmitting} loadingLabel="Iniciando sesión...">
        Iniciar sesión
      </SubmitButton>
    </form>
  );
}
