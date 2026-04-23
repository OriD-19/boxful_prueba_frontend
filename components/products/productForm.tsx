'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { type ProductSchema, productSchema } from '@/lib/validation/product';
import type { Product } from '@/types/api';

interface ProductFormProps {
  initialValues?: Product;
  onSubmit: (values: ProductSchema) => Promise<void>;
  submitLabel?: string;
}

export default function ProductForm({ initialValues, onSubmit, submitLabel = 'Save product' }: ProductFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<z.input<typeof productSchema>, undefined, z.output<typeof productSchema>>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: initialValues?.name ?? '',
      dimensions: initialValues?.dimensions ?? '',
      weight: initialValues?.weight ?? 0,
    },
  });

  return (
    <form
      className="space-y-3"
      onSubmit={handleSubmit(async (values) => {
        await onSubmit(values);
        if (!initialValues) {
          reset({ name: '', dimensions: '', weight: 0 });
        }
      })}
    >
      <div>
        <label htmlFor="name">Name</label>
        <input id="name" className="border p-2 w-full" {...register('name')} />
        {errors.name && <p className="text-red-600 text-sm">{errors.name.message}</p>}
      </div>

      <div>
        <label htmlFor="dimensions">Dimensions</label>
        <input id="dimensions" className="border p-2 w-full" {...register('dimensions')} />
        {errors.dimensions && <p className="text-red-600 text-sm">{errors.dimensions.message}</p>}
      </div>

      <div>
        <label htmlFor="weight">Weight</label>
        <input id="weight" type="number" step="0.01" className="border p-2 w-full" {...register('weight', { valueAsNumber: true })} />
        {errors.weight && <p className="text-red-600 text-sm">{errors.weight.message}</p>}
      </div>

      <button className="border px-4 py-2" type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Saving...' : submitLabel}
      </button>
    </form>
  );
}
