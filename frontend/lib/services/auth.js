import api from '../api';
import Cookies from 'js-cookie';

export const authService = {
  async login(email, password) {
    const response = await api.post('/auth/login', { email, password });
    
    // Simpan access token dari response.data.access_token
    if (response.data?.data?.access_token) {
      Cookies.set('token', response.data.data.access_token);
    }
    
    return response.data;
  },

  async register(userData) {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  logout() {
    Cookies.remove('token');
  },

  async getProfile() {
    const response = await api.get('/auth/profile');
    return response.data;
  }
};