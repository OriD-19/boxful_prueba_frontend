import { z } from 'zod';

export const loginSchema = z.object({
  email: z.email('Provide a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z.object({
  firstName: z.string().trim().min(2, 'El nombre debe tener al menos 2 caracteres'),
  lastName: z.string().trim().min(2, 'El apellido debe tener al menos 2 caracteres'),
  email: z.email('Ingresa un correo electrónico válido'),
  password: z
    .string()
    .min(8, 'La contraseña debe tener al menos 8 caracteres')
    .regex(/[a-z]/, 'La contraseña debe incluir una letra minúscula')
    .regex(/[A-Z]/, 'La contraseña debe incluir una letra mayúscula')
    .regex(/[0-9]/, 'La contraseña debe incluir un número')
    .regex(/[^A-Za-z0-9]/, 'La contraseña debe incluir un carácter especial'),
  confirmPassword: z.string().min(1, 'Repite la contraseña'),
  sex: z.enum(['MALE', 'FEMALE', 'OTHER'], {
    message: 'Selecciona el sexo',
  }),
  birthDate: z.string().optional(),
  whatsappNumber: z
    .string()
    .min(8, 'Ingresa un número de WhatsApp válido')
    .regex(/^\+\d{8,15}$/, 'El número debe incluir código de país y solo dígitos'),
}).superRefine((data, ctx) => {
  if (data.password !== data.confirmPassword) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['confirmPassword'],
      message: 'Las contraseñas no coinciden',
    });
  }
});

export type LoginSchema = z.infer<typeof loginSchema>;
export type RegisterSchema = z.infer<typeof registerSchema>;
