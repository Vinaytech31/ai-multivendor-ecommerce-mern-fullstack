import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to request headers
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const apiClient = {
  // Auth
  signup: (name: string, email: string, password: string, phone: string, role: string) =>
    api.post('/api/auth/signup', { name, email, password, phone, role }),
  login: (email: string, password: string) =>
    api.post('/api/auth/login', { email, password }),
  getProfile: () => api.get('/api/auth/profile'),
  updateProfile: (data: any) => api.put('/api/auth/profile', data),

  // Categories
  getCategories: () => api.get('/api/categories'),
  getCategoryBySlug: (slug: string) => api.get(`/api/categories/${slug}`),

  // Products
  getProducts: (params?: any) => api.get('/api/products', { params }),
  getProductById: (id: string) => api.get(`/api/products/${id}`),
  getFlashDeals: () => api.get('/api/products/flash-deals'),

  // Cart
  getCart: () => api.get('/api/cart'),
  addToCart: (productId: string, quantity: number) =>
    api.post('/api/cart/add', { productId, quantity }),
  removeFromCart: (productId: string) => api.delete(`/api/cart/${productId}`),
  clearCart: () => api.delete('/api/cart'),

  // Orders
  createOrder: (shippingAddress: any) => api.post('/api/orders', { shippingAddress }),
  getOrders: () => api.get('/api/orders'),
  getOrderById: (id: string) => api.get(`/api/orders/${id}`),
};

export default api;
