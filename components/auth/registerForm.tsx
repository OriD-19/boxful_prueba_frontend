'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { useAuth } from '@/hooks/useAuth';
import { type RegisterSchema, registerSchema } from '@/lib/validation/auth';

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

      <div>
        <label htmlFor="firstName">First name</label>
        <input id="firstName" {...register('firstName')} className="border p-2 w-full" />
        {errors.firstName && <p className="text-red-600 text-sm">{errors.firstName.message}</p>}
      </div>

      <div>
        <label htmlFor="lastName">Last name</label>
        <input id="lastName" {...register('lastName')} className="border p-2 w-full" />
        {errors.lastName && <p className="text-red-600 text-sm">{errors.lastName.message}</p>}
      </div>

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

      <div>
        <label htmlFor="whatsappNumber">Whatsapp number</label>
        <input id="whatsappNumber" {...register('whatsappNumber')} className="border p-2 w-full" />
      </div>

      {submitError && <p className="text-red-600 text-sm">{submitError}</p>}

      <button type="submit" disabled={isSubmitting} className="border px-4 py-2">
        {isSubmitting ? 'Creating account...' : 'Create account'}
      </button>
    </form>
  );
}
