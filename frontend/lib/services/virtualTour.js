import api from '../api';

export const virtualTourService = {
  async getAllTours() {
    const response = await api.get('/virtual-tour');
    return response.data;
  },

  async getTourById(id) {
    const response = await api.get(`/virtual-tour/${id}`);
    return response.data;
  },

  async createTour(tourData) {
    console.log('Creating tour with data:', tourData);
    
    const formData = new FormData();
    formData.append('nama', tourData.title);
    formData.append('deskripsi', tourData.description);
    formData.append('lokasi_id', tourData.lokasi_id || 1);
    formData.append('pitch', tourData.pitch || 0);
    formData.append('yaw', tourData.yaw || 0);
    formData.append('hfov', tourData.hfov || 100);
    
    if (tourData.image) {
      formData.append('image', tourData.image);
      console.log('Image file:', tourData.image.name, tourData.image.type);
    } else {
      console.log('No image file provided');
    }
    
    // Debug FormData contents
    for (let [key, value] of formData.entries()) {
      console.log(key, value);
    }
    
    try {
      const response = await api.post('/virtual-tour', formData);
      return response.data;
    } catch (error) {
      console.error('Backend error response:', error.response?.data);
      console.error('Backend error status:', error.response?.status);
      throw error;
    }
  },

  async updateTour(id, tourData) {
    const formData = new FormData();
    formData.append('nama', tourData.title);
    formData.append('deskripsi', tourData.description);
    formData.append('lokasi_id', tourData.lokasi_id || 1);
    formData.append('pitch', tourData.pitch || 0);
    formData.append('yaw', tourData.yaw || 0);
    formData.append('hfov', tourData.hfov || 100);
    
    if (tourData.image) {
      formData.append('image', tourData.image);
    }
    
    const response = await api.put(`/virtual-tour/${id}`, formData);
    return response.data;
  },

  async deleteTour(id) {
    const response = await api.delete(`/virtual-tour/${id}`);
    return response.data;
  }
};
