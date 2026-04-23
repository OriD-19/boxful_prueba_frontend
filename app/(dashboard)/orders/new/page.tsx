import OrderForm from '@/components/orders/orderForm';

export default function NewOrderPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">Create order</h1>
      <OrderForm />
    </section>
  );
}
