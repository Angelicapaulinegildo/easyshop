import axios from 'axios';
import { useStore } from '../store/useStore';

const api = axios.create({ baseURL: 'https://api.easyshop.mock/v1' });

api.interceptors.request.use((config) => {
  if (config.url === '/products' && config.method === 'get') {
    const state = useStore.getState();
    return Promise.resolve({ ...config, data: state.products });
  }
  return config;
});

export default api;