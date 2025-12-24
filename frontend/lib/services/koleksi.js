import api from '../api';

export const koleksiService = {
  async getAllKoleksi() {
    const response = await api.get('/lokasi');
    return response.data;
  },

  async getKoleksiById(id) {
    const response = await api.get(`/lokasi/${id}`);
    return response.data;
  },

  async createKoleksi(koleksiData) {
    const formData = new FormData();
    Object.keys(koleksiData).forEach(key => {
      if (key === 'image' && koleksiData[key]) {
        formData.append(key, koleksiData[key]);
      } else {
        formData.append(key, koleksiData[key]);
      }
    });
    
    const response = await api.post('/lokasi', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  async updateKoleksi(id, koleksiData) {
    const formData = new FormData();
    Object.keys(koleksiData).forEach(key => {
      if (key === 'image' && koleksiData[key]) {
        formData.append(key, koleksiData[key]);
      } else {
        formData.append(key, koleksiData[key]);
      }
    });
    
    const response = await api.put(`/lokasi/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  async deleteKoleksi(id) {
    const response = await api.delete(`/lokasi/${id}`);
    return response.data;
  }
};