'use client';

import { useState } from 'react';

import ProductForm from '@/components/products/productForm';
import ProductList from '@/components/products/productList';
import { useProducts } from '@/hooks/useProducts';
import type { Product } from '@/types/api';

export default function ProductsPage() {
  const { productsQuery, createMutation, updateMutation, deleteMutation } = useProducts();
  const [editingProduct, setEditingProduct] = useState<Product | undefined>();

  if (productsQuery.isLoading) {
    return <p>Loading products...</p>;
  }

  const products = productsQuery.data ?? [];

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">Products</h1>

      <div className="border rounded p-4">
        <h2 className="text-lg font-medium mb-2">{editingProduct ? 'Edit product' : 'Create product'}</h2>
        <ProductForm
          initialValues={editingProduct}
          submitLabel={editingProduct ? 'Update product' : 'Create product'}
          onSubmit={async (values) => {
            if (editingProduct) {
              await updateMutation.mutateAsync({ id: editingProduct.id, payload: values });
              setEditingProduct(undefined);
              return;
            }

            await createMutation.mutateAsync(values);
          }}
        />
      </div>

      <ProductList
        products={products}
        onEdit={setEditingProduct}
        onDelete={async (id) => {
          await deleteMutation.mutateAsync(id);
          if (editingProduct?.id === id) {
            setEditingProduct(undefined);
          }
        }}
      />
    </section>
  );
}
