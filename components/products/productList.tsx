import type { Product } from '@/types/api';

interface ProductListProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: string) => Promise<void>;
}

export default function ProductList({ products, onEdit, onDelete }: ProductListProps) {
  if (products.length === 0) {
    return <p>No products yet.</p>;
  }

  return (
    <div className="border rounded p-4">
      <ul className="space-y-2">
        {products.map((product) => (
          <li key={product.id} className="flex items-center justify-between gap-3">
            <div>
              <p className="font-medium">{product.name}</p>
              <p className="text-sm text-gray-600">{product.dimensions} - {product.weight}kg</p>
            </div>
            <div className="space-x-2">
              <button className="border px-2 py-1" onClick={() => onEdit(product)}>
                Edit
              </button>
              <button className="border px-2 py-1" onClick={() => onDelete(product.id)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
