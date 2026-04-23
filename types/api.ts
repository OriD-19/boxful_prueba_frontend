export type OrderStatus = 'PENDING' | 'COLLECTED' | 'DELIVERED' | 'SETTLED';

export interface ApiErrorResponse {
  message: string;
  statusCode?: number;
  errors?: Record<string, string[]>;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  sex?: 'MALE' | 'FEMALE' | 'OTHER';
  birthDate?: string;
  whatsappNumber?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  sex?: 'MALE' | 'FEMALE' | 'OTHER';
  birthDate?: string;
  whatsappNumber?: string;
  totalAmountToSettle: number;
}

export interface Product {
  id: string;
  name: string;
  dimensions: string;
  weight: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductPayload {
  name: string;
  dimensions: string;
  weight: number;
}

export interface OrderProductItem {
  productId: string;
  quantity: number;
}

export interface CreateOrderPayload {
  pickupAddress: string;
  recipientName: string;
  recipientPhone: string;
  isCod: boolean;
  codAmount?: number;
  products: OrderProductItem[];
}

export interface Order {
  id: string;
  status: OrderStatus;
  pickupAddress: string;
  recipientName: string;
  recipientPhone: string;
  isCod: boolean;
  codAmount?: number;
  actualAmountCollected?: number;
  shippingCost?: number;
  codFee?: number;
  amountToSettle?: number;
  products: Array<{
    productId: string;
    quantity: number;
    product?: Product;
  }>;
  createdAt?: string;
  updatedAt?: string;
}

export interface OrderListResponse {
  data: Order[];
  page: number;
  pageSize: number;
  total: number;
}

export interface OrderEvent {
  type: 'order.created' | 'order.status.updated';
  userId: string;
  orderId: string;
  status: OrderStatus;
  amountToSettle: number;
  occurredAt: string;
}
