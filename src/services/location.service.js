import api from './api';

const locationService = {
  getAll: async () => {
    const response = await api.get('/locations');
    return response.data;
  }
};

export default locationService;