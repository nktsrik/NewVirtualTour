// src/services/virtualTour.service.js
import virtualTourRepository from '../repositories/virtualTour.repository.js';

const getAllVirtualTours = async (filters = {}) => {
  return await virtualTourRepository.getAllVirtualTours(filters);
};

const getVirtualTourById = async (id) => {
  const tour = await virtualTourRepository.getVirtualTourById(id);
  if (!tour) {
    throw new Error('Virtual tour tidak ditemukan');
  }
  return tour;
};

const createVirtualTour = async (tourData, userId) => {
  // Validasi input
  if (!tourData.nama || !tourData.lokasi_id) {
    throw new Error('Nama dan lokasi wajib diisi');
  }

  const newTour = await virtualTourRepository.createVirtualTour({
    ...tourData,
    created_by: userId
  });

  return newTour;
};

const updateVirtualTour = async (id, tourData, userId, userRole) => {
  // Cek apakah tour exists
  const existingTour = await virtualTourRepository.getVirtualTourById(id);
  if (!existingTour) {
    throw new Error('Virtual tour tidak ditemukan');
  }

  // Validasi permission (hanya creator atau admin yang bisa update)
  if (existingTour.created_by !== userId && userRole !== 1) {
    throw new Error('Anda tidak memiliki akses untuk mengupdate virtual tour ini');
  }

  const updatedTour = await virtualTourRepository.updateVirtualTour(id, tourData);
  return updatedTour;
};

const deleteVirtualTour = async (id, userId, userRole) => {
  // Cek apakah tour exists
  const existingTour = await virtualTourRepository.getVirtualTourById(id);
  if (!existingTour) {
    throw new Error('Virtual tour tidak ditemukan');
  }

  // Hanya admin yang bisa delete
  if (userRole !== 1) {
    throw new Error('Hanya admin yang dapat menghapus virtual tour');
  }

  const deletedTour = await virtualTourRepository.deleteVirtualTour(id);
  return deletedTour;
};

export default {
  getAllVirtualTours,
  getVirtualTourById,
  createVirtualTour,
  updateVirtualTour,
  deleteVirtualTour
};