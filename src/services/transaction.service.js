import api from './api';

const transactionService = {
  getAll: async (params) => {
    // Tetap gunakan return response saja agar .data-nya diolah di Page
    const response = await api.get('/transactions', { params });
    return response; 
  },
  
  // Sesuai rute di backend (stock-in dan stock-out)
  stockIn: async (data) => {
    return await api.post('/transactions/stock-in', data);
  },

  stockOut: async (data) => {
    return await api.post('/transactions/stock-out', data);
  },

  getById: async (id) => {
    return await api.get(`/transactions/${id}`);
  }
};

export default transactionService;