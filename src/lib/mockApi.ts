import { 
  mockUsers, 
  mockBrands, 
  mockCategories, 
  mockProducts, 
  mockVariants, 
  mockClients, 
  mockOrders,
  getProductWithRelations,
  getVariantWithProduct,
  getOrderWithDetails
} from './mockData';

// Simulate API delay
const delay = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms));

// Mock API responses
export const mockApi = {
  // Auth
  auth: {
    login: async (email: string, password: string) => {
      await delay(800);
      
      const user = mockUsers.find(u => u.email === email && u.password === password);
      
      if (!user) {
        throw {
          response: {
            data: { message: 'Invalid email or password' },
            status: 401,
          },
        };
      }

      const { password: _, ...userWithoutPassword } = user;
      
      return {
        data: {
          token: `mock-token-${user.id}`,
          user: userWithoutPassword,
        },
      };
    },
    
    register: async (data: any) => {
      await delay();
      return { data: { message: 'User registered successfully' } };
    },
    
    logout: async () => {
      await delay(300);
      return { data: { message: 'Logged out successfully' } };
    },
    
    refreshToken: async () => {
      await delay();
      return { data: { token: 'new-mock-token' } };
    },
  },

  // Brands
  brands: {
    getAll: async () => {
      await delay();
      return { data: mockBrands };
    },
    
    getById: async (id: string) => {
      await delay();
      const brand = mockBrands.find(b => b.id === id);
      if (!brand) throw { response: { status: 404 } };
      return { data: brand };
    },
    
    getProducts: async (brandId: string) => {
      await delay();
      const products = mockProducts.filter(p => p.brandId === brandId);
      return { data: products };
    },
    
    create: async (data: any) => {
      await delay();
      const newBrand = {
        id: `brand-${Date.now()}`,
        ...data,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      mockBrands.push(newBrand);
      return { data: newBrand };
    },
    
    update: async (id: string, data: any) => {
      await delay();
      const index = mockBrands.findIndex(b => b.id === id);
      if (index === -1) throw { response: { status: 404 } };
      mockBrands[index] = { ...mockBrands[index], ...data, updatedAt: new Date().toISOString() };
      return { data: mockBrands[index] };
    },
    
    delete: async (id: string) => {
      await delay();
      const index = mockBrands.findIndex(b => b.id === id);
      if (index === -1) throw { response: { status: 404 } };
      mockBrands.splice(index, 1);
      return { data: { message: 'Brand deleted' } };
    },
  },

  // Categories
  categories: {
    getAll: async () => {
      await delay();
      return { data: mockCategories };
    },
    
    getById: async (id: string) => {
      await delay();
      const category = mockCategories.find(c => c.id === id);
      if (!category) throw { response: { status: 404 } };
      return { data: category };
    },
    
    create: async (data: any) => {
      await delay();
      const newCategory = {
        id: `cat-${Date.now()}`,
        ...data,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      mockCategories.push(newCategory);
      return { data: newCategory };
    },
    
    update: async (id: string, data: any) => {
      await delay();
      const index = mockCategories.findIndex(c => c.id === id);
      if (index === -1) throw { response: { status: 404 } };
      mockCategories[index] = { ...mockCategories[index], ...data, updatedAt: new Date().toISOString() };
      return { data: mockCategories[index] };
    },
    
    delete: async (id: string) => {
      await delay();
      const index = mockCategories.findIndex(c => c.id === id);
      if (index === -1) throw { response: { status: 404 } };
      mockCategories.splice(index, 1);
      return { data: { message: 'Category deleted' } };
    },
  },

  // Products
  products: {
    getAll: async (params?: { brandId?: string; categoryId?: string }) => {
      await delay();
      let products = [...mockProducts];
      
      if (params?.brandId) {
        products = products.filter(p => p.brandId === params.brandId);
      }
      
      if (params?.categoryId) {
        products = products.filter(p => p.categoryId === params.categoryId);
      }
      
      // Add brand and category info
      const productsWithRelations = products.map(p => getProductWithRelations(p.id));
      
      return { data: productsWithRelations };
    },
    
    getById: async (id: string) => {
      await delay();
      const product = getProductWithRelations(id);
      if (!product) throw { response: { status: 404 } };
      return { data: product };
    },
    
    create: async (data: any) => {
      await delay();
      const newProduct = {
        id: `prod-${Date.now()}`,
        ...data,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      mockProducts.push(newProduct);
      return { data: newProduct };
    },
    
    update: async (id: string, data: any) => {
      await delay();
      const index = mockProducts.findIndex(p => p.id === id);
      if (index === -1) throw { response: { status: 404 } };
      mockProducts[index] = { ...mockProducts[index], ...data, updatedAt: new Date().toISOString() };
      return { data: mockProducts[index] };
    },
    
    delete: async (id: string) => {
      await delay();
      const index = mockProducts.findIndex(p => p.id === id);
      if (index === -1) throw { response: { status: 404 } };
      mockProducts.splice(index, 1);
      return { data: { message: 'Product deleted' } };
    },
  },

  // Variants
  variants: {
    getByProductId: async (productId: string) => {
      await delay();
      const variants = mockVariants.filter(v => v.productId === productId);
      return { data: variants };
    },
    
    create: async (data: any) => {
      await delay();
      const newVariant = {
        id: `var-${Date.now()}`,
        ...data,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      mockVariants.push(newVariant);
      return { data: newVariant };
    },
    
    update: async (id: string, data: any) => {
      await delay();
      const index = mockVariants.findIndex(v => v.id === id);
      if (index === -1) throw { response: { status: 404 } };
      mockVariants[index] = { ...mockVariants[index], ...data, updatedAt: new Date().toISOString() };
      return { data: mockVariants[index] };
    },
    
    delete: async (id: string) => {
      await delay();
      const index = mockVariants.findIndex(v => v.id === id);
      if (index === -1) throw { response: { status: 404 } };
      mockVariants.splice(index, 1);
      return { data: { message: 'Variant deleted' } };
    },
  },

  // Orders
  orders: {
    create: async (data: any, idempotencyKey: string) => {
      await delay();
      const newOrder = {
        id: `order-${Date.now()}`,
        orderId: `ORD-2024-${String(mockOrders.length + 1).padStart(3, '0')}`,
        ...data,
        status: 'pending' as const,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      mockOrders.push(newOrder);
      return { data: newOrder };
    },
    
    getAll: async (params?: any) => {
      await delay();
      let orders = [...mockOrders];
      
      if (params?.clientId) {
        orders = orders.filter(o => o.clientId === params.clientId);
      }
      
      if (params?.status) {
        orders = orders.filter(o => o.status === params.status);
      }
      
      // Add full details
      const ordersWithDetails = orders.map(o => getOrderWithDetails(o.id));
      
      return { data: ordersWithDetails };
    },
    
    getById: async (id: string) => {
      await delay();
      const order = getOrderWithDetails(id);
      if (!order) throw { response: { status: 404 } };
      return { data: order };
    },
    
    updateStatus: async (id: string, status: string) => {
      await delay();
      const index = mockOrders.findIndex(o => o.id === id);
      if (index === -1) throw { response: { status: 404 } };
      mockOrders[index] = { ...mockOrders[index], status: status as any, updatedAt: new Date().toISOString() };
      return { data: mockOrders[index] };
    },
  },

  // Clients
  clients: {
    getAll: async () => {
      await delay();
      return { data: mockClients };
    },
    
    getById: async (id: string) => {
      await delay();
      const client = mockClients.find(c => c.id === id);
      if (!client) throw { response: { status: 404 } };
      return { data: client };
    },
    
    create: async (data: any) => {
      await delay();
      const newClient = {
        id: `client-${Date.now()}`,
        ...data,
        role: 'shopkeeper',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      mockClients.push(newClient);
      return { data: newClient };
    },
    
    update: async (id: string, data: any) => {
      await delay();
      const index = mockClients.findIndex(c => c.id === id);
      if (index === -1) throw { response: { status: 404 } };
      mockClients[index] = { ...mockClients[index], ...data, updatedAt: new Date().toISOString() };
      return { data: mockClients[index] };
    },
    
    delete: async (id: string) => {
      await delay();
      const index = mockClients.findIndex(c => c.id === id);
      if (index === -1) throw { response: { status: 404 } };
      mockClients.splice(index, 1);
      return { data: { message: 'Client deleted' } };
    },
  },

  // Reports
  reports: {
    getMonthlySales: async (params?: any) => {
      await delay();
      return {
        data: [
          { month: '2024-01', sales: 15420.50, orders: 45 },
          { month: '2024-02', sales: 18750.25, orders: 52 },
          { month: '2024-03', sales: 22100.00, orders: 61 },
          { month: '2024-04', sales: 19800.75, orders: 58 },
          { month: '2024-05', sales: 25300.50, orders: 70 },
          { month: '2024-06', sales: 28900.25, orders: 78 },
        ],
      };
    },
    
    getTopSKUs: async (params?: any) => {
      await delay();
      return {
        data: [
          { sku: 'BJ-CFB-500', productName: 'Chocolate Fudge Brownie 500ml', totalSold: 450, revenue: 4045.50 },
          { sku: 'HD-VB-500', productName: 'Vanilla Bean 500ml', totalSold: 380, revenue: 3796.20 },
          { sku: 'MAG-ALM-6PK', productName: 'Almond Magnum Bar 6pk', totalSold: 320, revenue: 4156.80 },
          { sku: 'BR-MCC-500', productName: 'Mint Chocolate Chip 500ml', totalSold: 290, revenue: 2317.10 },
          { sku: 'BR-CS-6PK', productName: 'Cookie Sandwich 6pk', totalSold: 250, revenue: 2497.50 },
        ],
      };
    },
    
    getRevenueByClient: async () => {
      await delay();
      return {
        data: [
          { clientId: '2', clientName: 'Shop Owner', totalRevenue: 8500.50, orderCount: 25 },
          { clientId: '3', clientName: 'John Doe', totalRevenue: 6200.75, orderCount: 18 },
          { clientId: '4', clientName: 'Sarah Smith', totalRevenue: 5100.25, orderCount: 15 },
        ],
      };
    },
  },

  // Uploads
  uploads: {
    getCloudinarySignature: async () => {
      await delay();
      return {
        data: {
          signature: 'mock-signature',
          timestamp: Date.now(),
          cloudName: 'mock-cloud',
          apiKey: 'mock-api-key',
        },
      };
    },
    
    getS3Signature: async (filename: string, contentType: string) => {
      await delay();
      return {
        data: {
          url: 'https://mock-s3-url.com/upload',
          fields: {
            key: filename,
            'Content-Type': contentType,
          },
        },
      };
    },
  },
};
