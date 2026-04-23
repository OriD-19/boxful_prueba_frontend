import { z } from 'zod';

const orderProductSchema = z.object({
  productId: z.string().min(1, 'Select a product'),
  quantity: z.coerce.number().int().positive('Quantity must be at least 1'),
});

export const orderSchema = z
  .object({
    pickupAddress: z.string().min(1, 'Pickup address is required'),
    recipientName: z.string().min(1, 'Recipient name is required'),
    recipientPhone: z.string().min(5, 'Recipient phone is required'),
    isCod: z.boolean(),
    codAmount: z.coerce.number().optional(),
    products: z.array(orderProductSchema).min(1, 'At least one product is required'),
  })
  .superRefine((data, ctx) => {
    if (data.isCod && (!data.codAmount || data.codAmount <= 0)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'COD amount is required for COD orders',
        path: ['codAmount'],
      });
    }
  });

export type OrderSchema = z.infer<typeof orderSchema>;
