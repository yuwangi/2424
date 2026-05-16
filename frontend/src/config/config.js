// API Configuration
const API_BASE_URL = 'http://localhost:12424/api';

export default {
  API_BASE_URL,
  endpoints: {
    products: `${API_BASE_URL}/products`,
    contact: `${API_BASE_URL}/contact`,
    health: `${API_BASE_URL}/health`
  }
};
