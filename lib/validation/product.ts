import { z } from 'zod';

export const productSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  dimensions: z.string().min(1, 'Dimensions are required'),
  weight: z.coerce.number().positive('Weight must be greater than zero'),
});

export type ProductSchema = z.infer<typeof productSchema>;
