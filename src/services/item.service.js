import api from './api';

const itemService = {
  getAll: async (params) => {
    // Mendukung search, category filter, dan pagination
    const response = await api.get('/items', { params });
    return response.data; 
  },

  getById: async (id) => {
    const response = await api.get(`/items/${id}`);
    return response.data;
  },

  create: async (itemData) => {
    const response = await api.post('/items', itemData);
    return response.data;
  },

  update: async (id, itemData) => {
    const response = await api.put(`/items/${id}`, itemData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/items/${id}`);
    return response.data;
  }
};

export default itemService;