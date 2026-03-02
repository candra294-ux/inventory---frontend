import api from './api';

const unitService = {
  getAll: async () => {
    const response = await api.get('/units');
    return response.data;
  }
};

export default unitService;