import api from './axios';

export const productService = {
  // Obtener todos los productos
  // Obtener todos los productos (con paginación)
  getProducts: async ({ page = 1, limit = 10 } = {}) => {
    const response = await api.get('/products', { params: { page, limit } });
    return response.data;
  },

  // Obtener un producto por ID
  getProduct: async (id) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  // Crear producto (solo admin)
  createProduct: async (data) => {
    const response = await api.post('/products', data);
    return response.data;
  },

  // Actualizar producto (solo admin)
  updateProduct: async (id, data) => {
    const response = await api.put(`/products/${id}`, data);
    return response.data;
  },

  // Eliminar producto (solo admin)
  deleteProduct: async (id) => {
    const response = await api.delete(`/products/${id}`);
    return response.data;
  },
};
