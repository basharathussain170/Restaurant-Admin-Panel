import API from './api'

// ─── DASHBOARD ───────────────────────────────────────────
export const dashboardService = {
  getStats: () => API.get('/dashboard/stats'),
  getFeedback: () => API.get('/dashboard/feedback'),
}

// ─── MENU ────────────────────────────────────────────────
export const menuService = {
  // Categories
  getCategories: (search = '') => API.get(`/menu/categories?search=${search}`),
  createCategory: (data) => API.post('/menu/categories', data),
  updateCategory: (id, data) => API.put(`/menu/categories/${id}`, data),
  deleteCategory: (id) => API.delete(`/menu/categories/${id}`),

  // Food Items
  getFoodItems: (search = '') => API.get(`/menu/food-items?search=${search}`),
  createFoodItem: (data) => API.post('/menu/food-items', data),
  updateFoodItem: (id, data) => API.put(`/menu/food-items/${id}`, data),
  deleteFoodItem: (id) => API.delete(`/menu/food-items/${id}`),
}

// ─── BOOKINGS ────────────────────────────────────────────
export const bookingService = {
  getBookings: (params = {}) => API.get('/bookings', { params }),
  getBookingById: (id) => API.get(`/bookings/${id}`),
  createBooking: (data) => API.post('/bookings', data),
  updateBooking: (id, data) => API.put(`/bookings/${id}`, data),
  deleteBooking: (id) => API.delete(`/bookings/${id}`),
}

// ─── CATERING ────────────────────────────────────────────
export const cateringService = {
  getCaterings: (params = {}) => API.get('/catering', { params }),
  getCateringById: (id) => API.get(`/catering/${id}`),
  createCatering: (data) => API.post('/catering', data),
  updateCatering: (id, data) => API.put(`/catering/${id}`, data),
}

// ─── ORDERS ──────────────────────────────────────────────
export const orderService = {
  getOrders: (params = {}) => API.get('/orders', { params }),
  getOrderById: (id) => API.get(`/orders/${id}`),
  updateOrderStatus: (id, status) => API.patch(`/orders/${id}/status`, { status }),
}

// ─── CUSTOMERS ───────────────────────────────────────────
export const customerService = {
  getCustomers: (params = {}) => API.get('/customers', { params }),
  getCustomerById: (id) => API.get(`/customers/${id}`),
  deleteCustomer: (id) => API.delete(`/customers/${id}`),
}

// ─── SUB USERS ───────────────────────────────────────────
export const subUserService = {
  getSubUsers: (params = {}) => API.get('/sub-users', { params }),
  createSubUser: (data) => API.post('/sub-users', data),
  updateSubUser: (id, data) => API.put(`/sub-users/${id}`, data),
  deleteSubUser: (id) => API.delete(`/sub-users/${id}`),
}

// ─── PAYMENT ─────────────────────────────────────────────
export const paymentService = {
  getPayments: (params = {}) => API.get('/payments', { params }),
  getPaymentById: (id) => API.get(`/payments/${id}`),
}

// ─── BLOGS ───────────────────────────────────────────────
export const blogService = {
  getBlogs: (search = '') => API.get(`/blogs?search=${search}`),
  getBlogById: (id) => API.get(`/blogs/${id}`),
  createBlog: (data) => API.post('/blogs', data),
  updateBlog: (id, data) => API.put(`/blogs/${id}`, data),
  deleteBlog: (id) => API.delete(`/blogs/${id}`),
}

// ─── GALLERY ─────────────────────────────────────────────
export const galleryService = {
  getGallery: () => API.get('/gallery'),
  uploadMedia: (formData) => API.post('/gallery', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  deleteMedia: (id) => API.delete(`/gallery/${id}`),
}

// ─── QR CODE ─────────────────────────────────────────────
export const qrService = {
  generateQR: (data) => API.post('/qr/generate', data),
  getQRCodes: () => API.get('/qr'),
}

// ─── AUTH ────────────────────────────────────────────────
export const authService = {
  login: (credentials) => API.post('/auth/login', credentials),
  logout: () => API.post('/auth/logout'),
  getProfile: () => API.get('/auth/profile'),
  updateProfile: (data) => API.put('/auth/profile', data),
}
