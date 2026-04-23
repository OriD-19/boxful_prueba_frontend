'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { useAuth } from '@/hooks/useAuth';
import { type RegisterSchema, registerSchema } from '@/lib/validation/auth';
import { FormError, FormInput, SubmitButton } from '@/components/ui/form';

export default function RegisterForm() {
  const router = useRouter();
  const { register: registerUser } = useAuth();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null);
    try {
      await registerUser(values);
      router.push('/dashboard');
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'No se pudo crear la cuenta');
    }
  });

  return (
    <form onSubmit={onSubmit} className="space-y-4 max-w-md">
      <FormInput
        id="firstName"
        label="Nombre"
        placeholder="Ingresa tu nombre"
        error={errors.firstName?.message}
        {...register('firstName')}
      />

      <FormInput
        id="lastName"
        label="Apellido"
        placeholder="Ingresa tu apellido"
        error={errors.lastName?.message}
        {...register('lastName')}
      />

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
        autoComplete="new-password"
        placeholder="Crea una contraseña"
        error={errors.password?.message}
        {...register('password')}
      />

      <FormInput
        id="whatsappNumber"
        label="Número de WhatsApp"
        placeholder="Ingresa tu número"
        error={errors.whatsappNumber?.message}
        {...register('whatsappNumber')}
      />

      <FormError message={submitError} />

      <SubmitButton loading={isSubmitting} loadingLabel="Creando cuenta...">
        Crear cuenta
      </SubmitButton>
    </form>
  );
}
