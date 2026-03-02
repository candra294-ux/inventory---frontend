// src/services/dashboard.service.js
import api from './api';

const dashboardService = {
  getStats: async () => {
    const response = await api.get('/dashboard/summary');
    // Mengembalikan response.data agar komponen bisa mengakses .data atau .success
    return response.data; 
  },
  
  getStockAlerts: async () => {
    const response = await api.get('/dashboard/stock-alert');
    return response.data;
  },

  getTransactionChart: async () => {
    const response = await api.get('/dashboard/chart');
    return response.data;
  }
};

export default dashboardService;