import { User } from './auth';
import { Brand, Category, Product, ProductVariant, Order, Client, OrderItem } from '@/types';

// Mock Users for Testing
export const mockUsers: (User & { password: string })[] = [
  {
    id: '1',
    email: 'admin@icecream.com',
    name: 'Admin User',
    role: 'admin',
    password: 'admin123',
  },
  {
    id: '2',
    email: 'shop@icecream.com',
    name: 'Shop Owner',
    role: 'shopkeeper',
    password: 'shop123',
  },
  {
    id: '3',
    email: 'john@shop.com',
    name: 'John Doe',
    role: 'shopkeeper',
    password: 'john123',
  },
  {
    id: '4',
    email: 'sarah@shop.com',
    name: 'Sarah Smith',
    role: 'shopkeeper',
    password: 'sarah123',
  },
];

// Mock Brands
export const mockBrands: Brand[] = [
  {
    id: 'brand-1',
    name: 'Ben & Jerry\'s',
    description: 'Premium ice cream with unique flavors',
    logoUrl: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=200',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: 'brand-2',
    name: 'Häagen-Dazs',
    description: 'Luxury ice cream brand',
    logoUrl: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=200',
    createdAt: '2024-01-16T10:00:00Z',
    updatedAt: '2024-01-16T10:00:00Z',
  },
  {
    id: 'brand-3',
    name: 'Baskin-Robbins',
    description: '31 flavors and more',
    logoUrl: 'https://images.unsplash.com/photo-1488900128323-21503983a07e?w=200',
    createdAt: '2024-01-17T10:00:00Z',
    updatedAt: '2024-01-17T10:00:00Z',
  },
  {
    id: 'brand-4',
    name: 'Magnum',
    description: 'Premium ice cream bars',
    logoUrl: 'https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?w=200',
    createdAt: '2024-01-18T10:00:00Z',
    updatedAt: '2024-01-18T10:00:00Z',
  },
];

// Mock Categories
export const mockCategories: Category[] = [
  {
    id: 'cat-1',
    name: 'Tubs',
    description: 'Ice cream tubs and containers',
    createdAt: '2024-01-10T10:00:00Z',
    updatedAt: '2024-01-10T10:00:00Z',
  },
  {
    id: 'cat-2',
    name: 'Bars',
    description: 'Ice cream bars and sticks',
    createdAt: '2024-01-11T10:00:00Z',
    updatedAt: '2024-01-11T10:00:00Z',
  },
  {
    id: 'cat-3',
    name: 'Cones',
    description: 'Ice cream cones',
    createdAt: '2024-01-12T10:00:00Z',
    updatedAt: '2024-01-12T10:00:00Z',
  },
  {
    id: 'cat-4',
    name: 'Sandwiches',
    description: 'Ice cream sandwiches',
    createdAt: '2024-01-13T10:00:00Z',
    updatedAt: '2024-01-13T10:00:00Z',
  },
];

// Mock Products
export const mockProducts: Product[] = [
  {
    id: 'prod-1',
    name: 'Chocolate Fudge Brownie',
    description: 'Rich chocolate ice cream with fudge brownies',
    brandId: 'brand-1',
    categoryId: 'cat-1',
    images: ['https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400'],
    createdAt: '2024-02-01T10:00:00Z',
    updatedAt: '2024-02-01T10:00:00Z',
  },
  {
    id: 'prod-2',
    name: 'Vanilla Bean',
    description: 'Classic vanilla with real vanilla beans',
    brandId: 'brand-2',
    categoryId: 'cat-1',
    images: ['https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=400'],
    createdAt: '2024-02-02T10:00:00Z',
    updatedAt: '2024-02-02T10:00:00Z',
  },
  {
    id: 'prod-3',
    name: 'Strawberry Cheesecake',
    description: 'Strawberry ice cream with cheesecake pieces',
    brandId: 'brand-1',
    categoryId: 'cat-1',
    images: ['https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400'],
    createdAt: '2024-02-03T10:00:00Z',
    updatedAt: '2024-02-03T10:00:00Z',
  },
  {
    id: 'prod-4',
    name: 'Mint Chocolate Chip',
    description: 'Refreshing mint with chocolate chips',
    brandId: 'brand-3',
    categoryId: 'cat-1',
    images: ['https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400'],
    createdAt: '2024-02-04T10:00:00Z',
    updatedAt: '2024-02-04T10:00:00Z',
  },
  {
    id: 'prod-5',
    name: 'Almond Magnum Bar',
    description: 'Premium chocolate-covered ice cream bar with almonds',
    brandId: 'brand-4',
    categoryId: 'cat-2',
    images: ['https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?w=400'],
    createdAt: '2024-02-05T10:00:00Z',
    updatedAt: '2024-02-05T10:00:00Z',
  },
  {
    id: 'prod-6',
    name: 'Caramel Cone',
    description: 'Caramel ice cream in a waffle cone',
    brandId: 'brand-2',
    categoryId: 'cat-3',
    images: ['https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400'],
    createdAt: '2024-02-06T10:00:00Z',
    updatedAt: '2024-02-06T10:00:00Z',
  },
  {
    id: 'prod-7',
    name: 'Cookie Sandwich',
    description: 'Vanilla ice cream between chocolate cookies',
    brandId: 'brand-3',
    categoryId: 'cat-4',
    images: ['https://images.unsplash.com/photo-1481391243133-f96216dcb5d2?w=400'],
    createdAt: '2024-02-07T10:00:00Z',
    updatedAt: '2024-02-07T10:00:00Z',
  },
  {
    id: 'prod-8',
    name: 'Pistachio Dream',
    description: 'Creamy pistachio ice cream',
    brandId: 'brand-2',
    categoryId: 'cat-1',
    images: ['https://images.unsplash.com/photo-1560008581-09826d1de69e?w=400'],
    createdAt: '2024-02-08T10:00:00Z',
    updatedAt: '2024-02-08T10:00:00Z',
  },
];

// Mock Product Variants
export const mockVariants: ProductVariant[] = [
  // Chocolate Fudge Brownie variants
  {
    id: 'var-1',
    productId: 'prod-1',
    sku: 'BJ-CFB-500',
    price: 8.99,
    stock: 150,
    attributes: { size: '500ml', packaging: 'tub' },
    createdAt: '2024-02-01T10:00:00Z',
    updatedAt: '2024-02-01T10:00:00Z',
  },
  {
    id: 'var-2',
    productId: 'prod-1',
    sku: 'BJ-CFB-1L',
    price: 14.99,
    stock: 100,
    attributes: { size: '1L', packaging: 'tub' },
    createdAt: '2024-02-01T10:00:00Z',
    updatedAt: '2024-02-01T10:00:00Z',
  },
  // Vanilla Bean variants
  {
    id: 'var-3',
    productId: 'prod-2',
    sku: 'HD-VB-500',
    price: 9.99,
    stock: 200,
    attributes: { size: '500ml', packaging: 'tub' },
    createdAt: '2024-02-02T10:00:00Z',
    updatedAt: '2024-02-02T10:00:00Z',
  },
  {
    id: 'var-4',
    productId: 'prod-2',
    sku: 'HD-VB-1L',
    price: 16.99,
    stock: 120,
    attributes: { size: '1L', packaging: 'tub' },
    createdAt: '2024-02-02T10:00:00Z',
    updatedAt: '2024-02-02T10:00:00Z',
  },
  // Strawberry Cheesecake variants
  {
    id: 'var-5',
    productId: 'prod-3',
    sku: 'BJ-SC-500',
    price: 8.99,
    stock: 80,
    attributes: { size: '500ml', packaging: 'tub' },
    createdAt: '2024-02-03T10:00:00Z',
    updatedAt: '2024-02-03T10:00:00Z',
  },
  // Mint Chocolate Chip variants
  {
    id: 'var-6',
    productId: 'prod-4',
    sku: 'BR-MCC-500',
    price: 7.99,
    stock: 180,
    attributes: { size: '500ml', packaging: 'tub' },
    createdAt: '2024-02-04T10:00:00Z',
    updatedAt: '2024-02-04T10:00:00Z',
  },
  {
    id: 'var-7',
    productId: 'prod-4',
    sku: 'BR-MCC-1L',
    price: 13.99,
    stock: 90,
    attributes: { size: '1L', packaging: 'tub' },
    createdAt: '2024-02-04T10:00:00Z',
    updatedAt: '2024-02-04T10:00:00Z',
  },
  // Almond Magnum Bar
  {
    id: 'var-8',
    productId: 'prod-5',
    sku: 'MAG-ALM-6PK',
    price: 12.99,
    stock: 250,
    attributes: { count: '6 pack', type: 'bar' },
    createdAt: '2024-02-05T10:00:00Z',
    updatedAt: '2024-02-05T10:00:00Z',
  },
  {
    id: 'var-9',
    productId: 'prod-5',
    sku: 'MAG-ALM-12PK',
    price: 22.99,
    stock: 150,
    attributes: { count: '12 pack', type: 'bar' },
    createdAt: '2024-02-05T10:00:00Z',
    updatedAt: '2024-02-05T10:00:00Z',
  },
  // Caramel Cone
  {
    id: 'var-10',
    productId: 'prod-6',
    sku: 'HD-CC-4PK',
    price: 10.99,
    stock: 120,
    attributes: { count: '4 pack', type: 'cone' },
    createdAt: '2024-02-06T10:00:00Z',
    updatedAt: '2024-02-06T10:00:00Z',
  },
  // Cookie Sandwich
  {
    id: 'var-11',
    productId: 'prod-7',
    sku: 'BR-CS-6PK',
    price: 9.99,
    stock: 200,
    attributes: { count: '6 pack', type: 'sandwich' },
    createdAt: '2024-02-07T10:00:00Z',
    updatedAt: '2024-02-07T10:00:00Z',
  },
  // Pistachio Dream
  {
    id: 'var-12',
    productId: 'prod-8',
    sku: 'HD-PD-500',
    price: 11.99,
    stock: 75,
    attributes: { size: '500ml', packaging: 'tub' },
    createdAt: '2024-02-08T10:00:00Z',
    updatedAt: '2024-02-08T10:00:00Z',
  },
];

// Mock Clients (Shopkeepers)
export const mockClients: Client[] = [
  {
    id: '2',
    email: 'shop@icecream.com',
    name: 'Shop Owner',
    phone: '+1-555-0101',
    role: 'shopkeeper',
    createdAt: '2024-01-20T10:00:00Z',
    updatedAt: '2024-01-20T10:00:00Z',
  },
  {
    id: '3',
    email: 'john@shop.com',
    name: 'John Doe',
    phone: '+1-555-0102',
    role: 'shopkeeper',
    createdAt: '2024-01-21T10:00:00Z',
    updatedAt: '2024-01-21T10:00:00Z',
  },
  {
    id: '4',
    email: 'sarah@shop.com',
    name: 'Sarah Smith',
    phone: '+1-555-0103',
    role: 'shopkeeper',
    createdAt: '2024-01-22T10:00:00Z',
    updatedAt: '2024-01-22T10:00:00Z',
  },
];

// Mock Orders
export const mockOrders: Order[] = [
  {
    id: 'order-1',
    orderId: 'ORD-2024-001',
    clientId: '2',
    items: [
      {
        id: 'item-1',
        variantId: 'var-1',
        qty: 10,
        price: 8.99,
        subtotal: 89.90,
      },
      {
        id: 'item-2',
        variantId: 'var-3',
        qty: 5,
        price: 9.99,
        subtotal: 49.95,
      },
    ],
    totalAmount: 139.85,
    status: 'delivered',
    createdAt: '2024-02-10T10:00:00Z',
    updatedAt: '2024-02-15T10:00:00Z',
  },
  {
    id: 'order-2',
    orderId: 'ORD-2024-002',
    clientId: '3',
    items: [
      {
        id: 'item-3',
        variantId: 'var-8',
        qty: 20,
        price: 12.99,
        subtotal: 259.80,
      },
    ],
    totalAmount: 259.80,
    status: 'processing',
    createdAt: '2024-02-12T10:00:00Z',
    updatedAt: '2024-02-12T10:00:00Z',
  },
  {
    id: 'order-3',
    orderId: 'ORD-2024-003',
    clientId: '4',
    items: [
      {
        id: 'item-4',
        variantId: 'var-6',
        qty: 15,
        price: 7.99,
        subtotal: 119.85,
      },
      {
        id: 'item-5',
        variantId: 'var-11',
        qty: 10,
        price: 9.99,
        subtotal: 99.90,
      },
    ],
    totalAmount: 219.75,
    status: 'confirmed',
    createdAt: '2024-02-14T10:00:00Z',
    updatedAt: '2024-02-14T10:00:00Z',
  },
  {
    id: 'order-4',
    orderId: 'ORD-2024-004',
    clientId: '2',
    items: [
      {
        id: 'item-6',
        variantId: 'var-2',
        qty: 8,
        price: 14.99,
        subtotal: 119.92,
      },
    ],
    totalAmount: 119.92,
    status: 'pending',
    createdAt: '2024-02-16T10:00:00Z',
    updatedAt: '2024-02-16T10:00:00Z',
  },
];

// Helper function to get product with brand and category
export const getProductWithRelations = (productId: string) => {
  const product = mockProducts.find(p => p.id === productId);
  if (!product) return null;

  return {
    ...product,
    brand: mockBrands.find(b => b.id === product.brandId),
    category: mockCategories.find(c => c.id === product.categoryId),
  };
};

// Helper function to get variant with product
export const getVariantWithProduct = (variantId: string) => {
  const variant = mockVariants.find(v => v.id === variantId);
  if (!variant) return null;

  return {
    ...variant,
    product: getProductWithRelations(variant.productId),
  };
};

// Helper function to get order with full details
export const getOrderWithDetails = (orderId: string) => {
  const order = mockOrders.find(o => o.id === orderId);
  if (!order) return null;

  return {
    ...order,
    client: mockClients.find(c => c.id === order.clientId),
    items: order.items.map(item => ({
      ...item,
      variant: getVariantWithProduct(item.variantId),
    })),
  };
};
