import OrderDetail from '@/components/orders/orderDetail';

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <OrderDetail orderId={id} />;
}
