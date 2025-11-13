export interface Brand {
  id: string;
  name: string;
  description?: string;
  logoUrl?: string;
  logoPublicId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  name: string;
  description?: string;
  brandId: string;
  brand?: Brand;
  categoryId?: string;
  category?: Category;
  images?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ProductVariant {
  id: string;
  productId: string;
  product?: Product;
  sku: string;
  price: number;
  stock: number;
  attributes?: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string;
  variantId: string;
  variant?: ProductVariant;
  qty: number;
  price: number;
  subtotal: number;
}

export interface Order {
  id: string;
  orderId: string;
  clientId: string;
  client?: Client;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  metadata?: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

export interface Client {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role: string;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  variant: ProductVariant;
  quantity: number;
}

export interface MonthlySalesData {
  month: string;
  sales: number;
  orders: number;
}

export interface TopSKU {
  sku: string;
  productName: string;
  totalSold: number;
  revenue: number;
}

export interface RevenueByClient {
  clientId: string;
  clientName: string;
  totalRevenue: number;
  orderCount: number;
}
