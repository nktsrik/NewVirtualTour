// src/controllers/lokasi.controller.js
import lokasiService from '../services/lokasi.service.js';

const getAllLokasi = async (req, res) => {
  try {
    const filters = {
      kategori_id: req.query.kategori_id,
      status_id: req.query.status_id
    };

    const lokasi = await lokasiService.getAllLokasi(filters);
    
    res.json({
      success: true,
      message: 'Daftar lokasi berhasil diambil',
      data: lokasi
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getLokasiById = async (req, res) => {
  try {
    const { id } = req.params;
    const lokasi = await lokasiService.getLokasiById(id);
    
    res.json({
      success: true,
      message: 'Detail lokasi berhasil diambil',
      data: lokasi
    });
  } catch (error) {
    const statusCode = error.message === 'Lokasi tidak ditemukan' ? 404 : 500;
    res.status(statusCode).json({
      success: false,
      message: error.message
    });
  }
};

const createLokasi = async (req, res) => {
  try {
    // Hanya pengelola dan admin yang bisa buat lokasi
    if (req.user.role_id !== 1 && req.user.role_id !== 2) {
      return res.status(403).json({
        success: false,
        message: 'Akses ditolak. Hanya admin dan pengelola yang dapat membuat lokasi'
      });
    }

    const lokasi = await lokasiService.createLokasi(req.body, req.user.id);
    
    res.status(201).json({
      success: true,
      message: 'Lokasi berhasil dibuat',
      data: lokasi
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const updateLokasi = async (req, res) => {
  try {
    // Hanya pengelola dan admin yang bisa update lokasi
    if (req.user.role_id !== 1 && req.user.role_id !== 2) {
      return res.status(403).json({
        success: false,
        message: 'Akses ditolak. Hanya admin dan pengelola yang dapat mengupdate lokasi'
      });
    }

    const { id } = req.params;
    const lokasi = await lokasiService.updateLokasi(id, req.body, req.user.id);
    
    res.json({
      success: true,
      message: 'Lokasi berhasil diupdate',
      data: lokasi
    });
  } catch (error) {
    const statusCode = error.message.includes('tidak ditemukan') ? 404 : 
                      error.message.includes('tidak memiliki akses') ? 403 : 400;
    res.status(statusCode).json({
      success: false,
      message: error.message
    });
  }
};

const deleteLokasi = async (req, res) => {
  try {
    const { id } = req.params;
    await lokasiService.deleteLokasi(id, req.user.id, req.user.role_id);
    
    res.json({
      success: true,
      message: 'Lokasi berhasil dihapus'
    });
  } catch (error) {
    const statusCode = error.message.includes('tidak ditemukan') ? 404 : 
                      error.message.includes('Hanya admin') ? 403 : 500;
    res.status(statusCode).json({
      success: false,
      message: error.message
    });
  }
};

const getKategoriLokasi = async (req, res) => {
  try {
    const kategori = await lokasiService.getKategoriLokasi();
    
    res.json({
      success: true,
      message: 'Daftar kategori lokasi berhasil diambil',
      data: kategori
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export default {
  getAllLokasi,
  getLokasiById,
  createLokasi,
  updateLokasi,
  deleteLokasi,
  getKategoriLokasi
};