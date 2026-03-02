import api from './api';

const supplierService = {
  getAll: async () => {
    const response = await api.get('/suppliers');
    return response.data;
  },
  getById: async (id) => {
    const response = await api.get(`/suppliers/${id}`);
    return response.data;
  }
};

export default supplierService;