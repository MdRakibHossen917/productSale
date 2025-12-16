import axios from 'axios'

// Get API base URL from environment or use default
const getApiBaseURL = () => {
  // In production, use environment variable if set, otherwise use relative path
  // This allows proxying through Vercel or direct backend URL
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL
  }
  // Use relative path for same-origin requests (works with Vercel rewrites or proxy)
  return '/api'
}

// Create axios instance with base URL
const api = axios.create({
  baseURL: getApiBaseURL(),
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// API endpoints
export const productAPI = {
  getAll: () => api.get('/products'),
  getById: (id) => api.get(`/products/${id}`),
  getByCategory: (category) => api.get(`/products?category=${category}`),
}

export const cartAPI = {
  addItem: (productId, quantity) => api.post('/cart/add', { productId, quantity }),
  removeItem: (productId) => api.delete(`/cart/remove/${productId}`),
  updateQuantity: (productId, quantity) => api.put(`/cart/update/${productId}`, { quantity }),
  getCart: () => api.get('/cart'),
  clearCart: () => api.delete('/cart/clear'),
}

export const orderAPI = {
  create: (orderData) => api.post('/orders', orderData),
  getAll: () => api.get('/orders'),
  getById: (id) => api.get(`/orders/${id}`),
}

export const paymentAPI = {
  initiate: (orderData) => api.post('/payment/initiate', orderData),
  success: (paymentData) => api.post('/payment/success', paymentData),
  fail: (paymentData) => api.post('/payment/fail', paymentData),
  cancel: (paymentData) => api.post('/payment/cancel', paymentData),
}

export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (userData) => api.post('/auth/register', userData),
  verifyToken: () => api.get('/auth/verify'),
}

export const adminAPI = {
  createProduct: (productData) => api.post('/admin/products', productData),
  updateProduct: (id, productData) => api.put(`/admin/products/${id}`, productData),
  deleteProduct: (id) => api.delete(`/admin/products/${id}`),
  getAllOrders: () => api.get('/admin/orders'),
}

export default api

