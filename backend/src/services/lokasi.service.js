// src/services/lokasi.service.js
import lokasiRepository from '../repositories/lokasi.repository.js';

const getAllLokasi = async (filters = {}) => {
  return await lokasiRepository.getAllLokasi(filters);
};

const getLokasiById = async (id) => {
  const lokasi = await lokasiRepository.getLokasiById(id);
  if (!lokasi) {
    throw new Error('Lokasi tidak ditemukan');
  }
  return lokasi;
};

const createLokasi = async (lokasiData, userId) => {
  // Validasi input
  if (!lokasiData.nama || !lokasiData.kategori_id) {
    throw new Error('Nama dan kategori lokasi wajib diisi');
  }

  const newLokasi = await lokasiRepository.createLokasi({
    ...lokasiData,
    created_by: userId
  });

  return newLokasi;
};

const updateLokasi = async (id, lokasiData, userId) => {
  // Cek apakah lokasi exists
  const existingLokasi = await lokasiRepository.getLokasiById(id);
  if (!existingLokasi) {
    throw new Error('Lokasi tidak ditemukan');
  }

  // Validasi permission (hanya creator atau admin yang bisa update)
  if (existingLokasi.created_by !== userId && userId !== 1) { // 1 = admin role
    throw new Error('Anda tidak memiliki akses untuk mengupdate lokasi ini');
  }

  const updatedLokasi = await lokasiRepository.updateLokasi(id, lokasiData);
  return updatedLokasi;
};

const deleteLokasi = async (id, userId, userRole) => {
  // Cek apakah lokasi exists
  const existingLokasi = await lokasiRepository.getLokasiById(id);
  if (!existingLokasi) {
    throw new Error('Lokasi tidak ditemukan');
  }

  // Hanya admin yang bisa delete
  if (userRole !== 1) {
    throw new Error('Hanya admin yang dapat menghapus lokasi');
  }

  const deletedLokasi = await lokasiRepository.deleteLokasi(id);
  return deletedLokasi;
};

const getKategoriLokasi = async () => {
  return await lokasiRepository.getKategoriLokasi();
};

export default {
  getAllLokasi,
  getLokasiById,
  createLokasi,
  updateLokasi,
  deleteLokasi,
  getKategoriLokasi
};