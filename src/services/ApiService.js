import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const authService = {
  login: (email, password) => api.get(`/users?email=${email}&password=${password}`),
  register: (userData) => api.post('/users', userData),
};

export const turfService = {
  getAll: () => api.get('/turfs'),
  getById: (id) => api.get(`/turfs/${id}`),
  create: (turfData) => api.post('/turfs', turfData),
  update: (id, turfData) => api.put(`/turfs/${id}`, turfData),
  delete: (id) => api.delete(`/turfs/${id}`),
};

export const cartService = {
  getCart: () => api.get('/cart'),
  addToCart: (item) => api.post('/cart', item),
  updateCartItem: (id, item) => api.put(`/cart/${id}`, item),
  removeFromCart: (id) => api.delete(`/cart/${id}`),
  clearCart: () => api.get('/cart').then(response => {
    const deletePromises = response.data.map(item => api.delete(`/cart/${item.id}`));
    return Promise.all(deletePromises);
  }),
};

export const bookingService = {
  getAll: () => api.get('/bookings'),
  create: (bookingData) => api.post('/bookings', bookingData),
};

export default api;