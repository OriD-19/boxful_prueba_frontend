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
      setSubmitError(error instanceof Error ? error.message : 'Register failed');
    }
  });

  return (
    <form onSubmit={onSubmit} className="space-y-4 max-w-md">
      <h1 className="text-2xl font-semibold">Register</h1>

      <FormInput
        id="firstName"
        label="First name"
        error={errors.firstName?.message}
        {...register('firstName')}
      />

      <FormInput
        id="lastName"
        label="Last name"
        error={errors.lastName?.message}
        {...register('lastName')}
      />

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

      <FormInput
        id="whatsappNumber"
        label="Whatsapp number"
        error={errors.whatsappNumber?.message}
        {...register('whatsappNumber')}
      />

      <FormError message={submitError} />

      <SubmitButton loading={isSubmitting} loadingLabel="Creating account...">
        Create account
      </SubmitButton>
    </form>
  );
}
