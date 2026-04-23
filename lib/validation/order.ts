import { z } from 'zod';

const orderItemSchema = z.object({
  productId: z.string().min(1, 'Selecciona un producto'),
  quantity: z.coerce.number().int().positive('La cantidad debe ser mayor a cero'),
});

export const orderGeneralStepSchema = z
  .object({
    collectionAddress: z.string().min(1, 'La dirección de recolección es obligatoria'),
    scheduledDate: z.string().min(1, 'La fecha programada es obligatoria'),
    representativeFirstName: z.string().min(1, 'El nombre del representante es obligatorio'),
    representativeLastName: z.string().min(1, 'El apellido del representante es obligatorio'),
    representativeEmail: z.email('Ingresa un correo válido'),
    representativePhone: z.string().min(5, 'El teléfono del representante es obligatorio'),
    recipientAddress: z.string().min(1, 'La dirección del destinatario es obligatoria'),
    department: z.string().min(1, 'El departamento es obligatorio'),
    municipality: z.string().min(1, 'El municipio es obligatorio'),
    landmark: z.string().min(1, 'El punto de referencia es obligatorio'),
    additionalInstructions: z.string().optional(),
    isCod: z.boolean(),
    codAmount: z.coerce.number().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.isCod && (!data.codAmount || data.codAmount <= 0)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'El monto contra entrega es obligatorio',
        path: ['codAmount'],
      });
    }
  });

export const orderProductDraftSchema = z.object({
  name: z.string().min(1, 'El nombre del producto es obligatorio'),
  length: z.coerce.number().positive('El largo debe ser mayor a cero'),
  width: z.coerce.number().positive('El ancho debe ser mayor a cero'),
  height: z.coerce.number().positive('El alto debe ser mayor a cero'),
  weight: z.coerce.number().positive('El peso debe ser mayor a cero'),
  quantity: z.coerce.number().int().positive('La cantidad debe ser mayor a cero'),
});

export const createOrderSchema = z.object({
  general: orderGeneralStepSchema,
  items: z.array(orderItemSchema).min(1, 'Debes agregar al menos un producto'),
});

export type OrderGeneralStepValues = z.infer<typeof orderGeneralStepSchema>;
export type OrderProductDraftValues = z.infer<typeof orderProductDraftSchema>;
export type CreateOrderWizardValues = z.infer<typeof createOrderSchema>;
