import axios, { AxiosError, AxiosRequestConfig, InternalAxiosRequestConfig } from 'axios';
import { mockApi } from './mockApi';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';
const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API === 'true';

// Create axios instance
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Important for httpOnly cookies
});

// Request interceptor - attach JWT token
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Get token from localStorage (or cookies)
    const token = localStorage.getItem('auth_token');
    
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - handle common errors
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };

    // Handle 401 Unauthorized
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      // Clear local storage and redirect to login
      localStorage.removeItem('auth_token');
      localStorage.removeItem('auth_user');
      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);

// API helper functions
export const api = {
  // Auth
  auth: {
    login: (email: string, password: string) =>
      USE_MOCK_API ? mockApi.auth.login(email, password) : apiClient.post('/auth/login', { email, password }),
    register: (data: { email: string; password: string; name: string; role: string }) =>
      USE_MOCK_API ? mockApi.auth.register(data) : apiClient.post('/auth/register', data),
    logout: () =>
      USE_MOCK_API ? mockApi.auth.logout() : apiClient.post('/auth/logout'),
    refreshToken: () =>
      USE_MOCK_API ? mockApi.auth.refreshToken() : apiClient.post('/auth/refresh'),
  },

  // Brands
  brands: {
    getAll: () => USE_MOCK_API ? mockApi.brands.getAll() : apiClient.get('/brands'),
    getById: (id: string) => USE_MOCK_API ? mockApi.brands.getById(id) : apiClient.get(`/brands/${id}`),
    getProducts: (brandId: string) => USE_MOCK_API ? mockApi.brands.getProducts(brandId) : apiClient.get(`/brands/${brandId}/products`),
    create: (data: { name: string; description?: string; logoUrl?: string; logoPublicId?: string }) =>
      USE_MOCK_API ? mockApi.brands.create(data) : apiClient.post('/admin/brands', data),
    update: (id: string, data: Partial<{ name: string; description?: string; logoUrl?: string; logoPublicId?: string }>) =>
      USE_MOCK_API ? mockApi.brands.update(id, data) : apiClient.put(`/admin/brands/${id}`, data),
    delete: (id: string) => USE_MOCK_API ? mockApi.brands.delete(id) : apiClient.delete(`/admin/brands/${id}`),
  },

  // Categories
  categories: {
    getAll: () => USE_MOCK_API ? mockApi.categories.getAll() : apiClient.get('/categories'),
    getById: (id: string) => USE_MOCK_API ? mockApi.categories.getById(id) : apiClient.get(`/categories/${id}`),
    create: (data: { name: string; description?: string }) =>
      USE_MOCK_API ? mockApi.categories.create(data) : apiClient.post('/admin/categories', data),
    update: (id: string, data: Partial<{ name: string; description?: string }>) =>
      USE_MOCK_API ? mockApi.categories.update(id, data) : apiClient.put(`/admin/categories/${id}`, data),
    delete: (id: string) => USE_MOCK_API ? mockApi.categories.delete(id) : apiClient.delete(`/admin/categories/${id}`),
  },

  // Products
  products: {
    getAll: (params?: { brandId?: string; categoryId?: string }) =>
      USE_MOCK_API ? mockApi.products.getAll(params) : apiClient.get('/products', { params }),
    getById: (id: string) => USE_MOCK_API ? mockApi.products.getById(id) : apiClient.get(`/products/${id}`),
    create: (data: {
      name: string;
      description?: string;
      brandId: string;
      categoryId?: string;
      images?: string[];
    }) => USE_MOCK_API ? mockApi.products.create(data) : apiClient.post('/admin/products', data),
    update: (id: string, data: Partial<{
      name: string;
      description?: string;
      brandId: string;
      categoryId?: string;
      images?: string[];
    }>) => USE_MOCK_API ? mockApi.products.update(id, data) : apiClient.put(`/admin/products/${id}`, data),
    delete: (id: string) => USE_MOCK_API ? mockApi.products.delete(id) : apiClient.delete(`/admin/products/${id}`),
  },

  // Variants
  variants: {
    getByProductId: (productId: string) => USE_MOCK_API ? mockApi.variants.getByProductId(productId) : apiClient.get(`/products/${productId}/variants`),
    create: (data: {
      productId: string;
      sku: string;
      price: number;
      stock: number;
      attributes?: Record<string, any>;
    }) => USE_MOCK_API ? mockApi.variants.create(data) : apiClient.post('/admin/variants', data),
    update: (id: string, data: Partial<{
      sku: string;
      price: number;
      stock: number;
      attributes?: Record<string, any>;
    }>) => USE_MOCK_API ? mockApi.variants.update(id, data) : apiClient.put(`/admin/variants/${id}`, data),
    delete: (id: string) => USE_MOCK_API ? mockApi.variants.delete(id) : apiClient.delete(`/admin/variants/${id}`),
  },

  // Orders
  orders: {
    create: (
      data: {
        clientId: string;
        items: Array<{ variantId: string; qty: number }>;
        metadata?: Record<string, any>;
      },
      idempotencyKey: string
    ) =>
      USE_MOCK_API ? mockApi.orders.create(data, idempotencyKey) : apiClient.post('/orders', data, {
        headers: { 'x-idempotency-key': idempotencyKey },
      }),
    getAll: (params?: { clientId?: string; status?: string; startDate?: string; endDate?: string }) =>
      USE_MOCK_API ? mockApi.orders.getAll(params) : apiClient.get('/orders', { params }),
    getById: (id: string) => USE_MOCK_API ? mockApi.orders.getById(id) : apiClient.get(`/orders/${id}`),
    updateStatus: (id: string, status: string) =>
      USE_MOCK_API ? mockApi.orders.updateStatus(id, status) : apiClient.put(`/admin/orders/${id}/status`, { status }),
  },

  // Clients (Admin only)
  clients: {
    getAll: () => USE_MOCK_API ? mockApi.clients.getAll() : apiClient.get('/admin/clients'),
    getById: (id: string) => USE_MOCK_API ? mockApi.clients.getById(id) : apiClient.get(`/admin/clients/${id}`),
    create: (data: { email: string; name: string; phone?: string }) =>
      USE_MOCK_API ? mockApi.clients.create(data) : apiClient.post('/admin/clients', data),
    update: (id: string, data: Partial<{ email: string; name: string; phone?: string }>) =>
      USE_MOCK_API ? mockApi.clients.update(id, data) : apiClient.put(`/admin/clients/${id}`, data),
    delete: (id: string) => USE_MOCK_API ? mockApi.clients.delete(id) : apiClient.delete(`/admin/clients/${id}`),
  },

  // Reports & Analytics
  reports: {
    getMonthlySales: (params?: { year?: number; month?: number }) =>
      USE_MOCK_API ? mockApi.reports.getMonthlySales(params) : apiClient.get('/admin/reports/monthly-sales', { params }),
    getTopSKUs: (params?: { limit?: number }) =>
      USE_MOCK_API ? mockApi.reports.getTopSKUs(params) : apiClient.get('/admin/reports/top-skus', { params }),
    getRevenueByClient: () =>
      USE_MOCK_API ? mockApi.reports.getRevenueByClient() : apiClient.get('/admin/reports/revenue-by-client'),
  },

  // File uploads
  uploads: {
    getCloudinarySignature: () => USE_MOCK_API ? mockApi.uploads.getCloudinarySignature() : apiClient.get('/admin/cloudinary-signature'),
    getS3Signature: (filename: string, contentType: string) =>
      USE_MOCK_API ? mockApi.uploads.getS3Signature(filename, contentType) : apiClient.get('/admin/s3-signature', { params: { filename, contentType } }),
  },
};

export default api;
