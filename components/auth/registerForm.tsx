'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import dayjs from 'dayjs';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

import DatePickerInput from '@/components/ui/datePicker';
import { FormError, FormInput, SubmitButton } from '@/components/ui/form';
import PhoneInput from '@/components/ui/phoneInput';
import { useAuth } from '@/hooks/useAuth';
import { type RegisterSchema, registerSchema } from '@/lib/validation/auth';

export default function RegisterForm() {
  const router = useRouter();
  const { register: registerUser } = useAuth();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [phoneCountryCode, setPhoneCountryCode] = useState('+503');
  const [phoneNumber, setPhoneNumber] = useState('');

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      confirmPassword: '',
      sex: 'MALE',
      birthDate: '',
      whatsappNumber: '',
    },
  });

  useEffect(() => {
    setValue('whatsappNumber', `${phoneCountryCode}${phoneNumber}`, {
      shouldDirty: phoneNumber.length > 0,
      shouldValidate: false,
    });
  }, [phoneCountryCode, phoneNumber, setValue]);

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null);
    try {
      const { confirmPassword, ...payload } = values;
      void confirmPassword;
      await registerUser(payload);
      router.push('/orders/new');
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'No se pudo crear la cuenta');
    }
  });

  return (
    <form onSubmit={onSubmit} className="flex flex-col space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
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
      </div>

      <div className="grid gap-4 md:grid-cols-2">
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
      </div>

      <FormInput
        id="confirmPassword"
        label="Repetir contraseña"
        type="password"
        autoComplete="new-password"
        placeholder="Repite tu contraseña"
        error={errors.confirmPassword?.message}
        {...register('confirmPassword')}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-1">
          <label htmlFor="sex" className="ui-field-label">
            Sexo
          </label>
          <select id="sex" className="ui-input" {...register('sex')}>
            <option value="MALE">Masculino</option>
            <option value="FEMALE">Femenino</option>
            <option value="OTHER">Otro</option>
          </select>
          {errors.sex ? <p className="text-sm text-red-600">{errors.sex.message}</p> : null}
        </div>

        <Controller
          control={control}
          name="birthDate"
          render={({ field }) => (
            <DatePickerInput
              id="birthDate"
              label="Fecha de nacimiento"
              placeholder="Selecciona tu fecha de nacimiento"
              value={field.value ? dayjs(field.value) : null}
              onDateChange={(date, dateString) => {
                field.onChange(date ? dateString ?? '' : '');
              }}
            />
          )}
        />
      </div>

      <div className="space-y-1">
        <PhoneInput
          id="whatsappNumber"
          label="Número de WhatsApp"
          placeholder="77777777"
          countryCode={phoneCountryCode}
          value={phoneNumber}
          onCountryCodeChange={setPhoneCountryCode}
          onPhoneChange={setPhoneNumber}
        />
        <input type="hidden" {...register('whatsappNumber')} />
        {errors.whatsappNumber ? <p className="text-sm text-red-600">{errors.whatsappNumber.message}</p> : null}
      </div>

      <FormError message={submitError} />

      <SubmitButton loading={isSubmitting} loadingLabel="Creando cuenta...">
        Crear cuenta
      </SubmitButton>
    </form>
  );
}
