'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useMemo } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { z } from 'zod';

import { useOrders } from '@/hooks/useOrders';
import { useProducts } from '@/hooks/useProducts';
import { orderSchema } from '@/lib/validation/order';

export default function OrderForm() {
  const router = useRouter();
  const { productsQuery } = useProducts();
  const { createMutation } = useOrders();

  const products = useMemo(() => productsQuery.data ?? [], [productsQuery.data]);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<z.input<typeof orderSchema>, undefined, z.output<typeof orderSchema>>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      isCod: false,
      products: [{ productId: '', quantity: 1 }],
    },
  });

  const isCod = useWatch({ control, name: 'isCod' });

  return (
    <form
      className="space-y-3 max-w-2xl"
      onSubmit={handleSubmit(async (values) => {
        await createMutation.mutateAsync(values);
        router.push('/orders');
      })}
    >
      <div>
        <label htmlFor="pickupAddress">Pickup address</label>
        <input id="pickupAddress" className="border p-2 w-full" {...register('pickupAddress')} />
        {errors.pickupAddress && <p className="text-red-600 text-sm">{errors.pickupAddress.message}</p>}
      </div>

      <div>
        <label htmlFor="recipientName">Recipient name</label>
        <input id="recipientName" className="border p-2 w-full" {...register('recipientName')} />
        {errors.recipientName && <p className="text-red-600 text-sm">{errors.recipientName.message}</p>}
      </div>

      <div>
        <label htmlFor="recipientPhone">Recipient phone</label>
        <input id="recipientPhone" className="border p-2 w-full" {...register('recipientPhone')} />
        {errors.recipientPhone && <p className="text-red-600 text-sm">{errors.recipientPhone.message}</p>}
      </div>

      <label className="flex items-center gap-2">
        <input type="checkbox" {...register('isCod')} />
        Cash on delivery
      </label>

      {isCod && (
        <div>
          <label htmlFor="codAmount">COD amount</label>
          <input id="codAmount" type="number" className="border p-2 w-full" {...register('codAmount')} />
          {errors.codAmount && <p className="text-red-600 text-sm">{errors.codAmount.message}</p>}
        </div>
      )}

      <div>
        <label htmlFor="productId">Product</label>
        <select id="productId" className="border p-2 w-full" {...register('products.0.productId')}>
          <option value="">Select a product</option>
          {products.map((product) => (
            <option key={product.id} value={product.id}>
              {product.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="quantity">Quantity</label>
        <input id="quantity" type="number" className="border p-2 w-full" {...register('products.0.quantity')} />
      </div>

      <button className="border px-4 py-2" type="submit" disabled={createMutation.isPending}>
        {createMutation.isPending ? 'Creating order...' : 'Create order'}
      </button>
    </form>
  );
}
