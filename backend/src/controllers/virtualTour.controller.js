// src/controllers/virtualTour.controller.js
import virtualTourService from '../services/virtualTour.service.js';

const getAllVirtualTours = async (req, res) => {
  try {
    const filters = {
      lokasi_id: req.query.lokasi_id,
      status_id: req.query.status_id
    };

    const tours = await virtualTourService.getAllVirtualTours(filters);
    
    res.json({
      success: true,
      message: 'Daftar virtual tour berhasil diambil',
      data: tours
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getVirtualTourById = async (req, res) => {
  try {
    const { id } = req.params;
    const tour = await virtualTourService.getVirtualTourById(id);
    
    res.json({
      success: true,
      message: 'Detail virtual tour berhasil diambil',
      data: tour
    });
  } catch (error) {
    const statusCode = error.message === 'Virtual tour tidak ditemukan' ? 404 : 500;
    res.status(statusCode).json({
      success: false,
      message: error.message
    });
  }
};

const createVirtualTour = async (req, res) => {
  try {
    console.log('=== CREATE VIRTUAL TOUR DEBUG ===');
    console.log('User:', req.user);
    console.log('Body:', req.body);
    console.log('File:', req.file);
    
    // Hanya pengelola dan admin yang bisa buat virtual tour
    console.log('User role check:', req.user.role, req.user.role_id);
    
    // Check role by string (from database) or role_id (if exists)
    const userRole = req.user.role || req.user.role_name;
    const isAdmin = userRole === 'admin' || req.user.role_id === 1;
    const isPengelola = userRole === 'pengelola' || req.user.role_id === 2;
    
    if (!isAdmin && !isPengelola) {
      return res.status(403).json({
        success: false,
        message: `Akses ditolak. Role '${userRole}' tidak dapat membuat virtual tour. Hanya admin dan pengelola yang diizinkan.`
      });
    }

    // Validate required fields
    if (!req.body.nama) {
      return res.status(400).json({
        success: false,
        message: 'Nama virtual tour wajib diisi'
      });
    }

    // Handle uploaded file
    if (req.file) {
      req.body.image_path = `/uploads/images360/${req.file.filename}`;
      console.log('Image uploaded:', req.body.image_path);
    } else {
      return res.status(400).json({
        success: false,
        message: 'Gambar 360° wajib diupload'
      });
    }
    
    // Validate lokasi_id exists
    if (req.body.lokasi_id) {
      const db = await import('../config/database.js');
      const lokasiCheck = await db.default.query('SELECT id FROM lokasi WHERE id = $1', [req.body.lokasi_id]);
      
      if (lokasiCheck.rows.length === 0) {
        return res.status(400).json({
          success: false,
          message: `Lokasi dengan ID ${req.body.lokasi_id} tidak ditemukan. Pilih lokasi yang valid.`
        });
      }
    }
    
    // Set default values
    req.body.status_id = req.body.status_id || 1;
    req.body.is_default = req.body.is_default || false;
    
    // Use first available lokasi if not specified
    if (!req.body.lokasi_id) {
      const db = await import('../config/database.js');
      const firstLokasi = await db.default.query('SELECT id FROM lokasi ORDER BY id LIMIT 1');
      req.body.lokasi_id = firstLokasi.rows[0]?.id || 2;
    }

    console.log('Final tour data:', req.body);

    const tour = await virtualTourService.createVirtualTour(req.body, req.user.id);
    
    res.status(201).json({
      success: true,
      message: 'Virtual tour berhasil dibuat',
      data: tour
    });
  } catch (error) {
    console.error('Controller error:', error);
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const updateVirtualTour = async (req, res) => {
  try {
    // Hanya pengelola dan admin yang bisa update virtual tour
    if (req.user.role_id !== 1 && req.user.role_id !== 2) {
      return res.status(403).json({
        success: false,
        message: 'Akses ditolak. Hanya admin dan pengelola yang dapat mengupdate virtual tour'
      });
    }

    // Handle uploaded file
    if (req.file) {
      req.body.image_path = `/uploads/images360/${req.file.filename}`;
    }
    
    // Set default values if not provided
    req.body.status_id = req.body.status_id || 1;
    req.body.is_default = req.body.is_default || false;

    const { id } = req.params;
    const tour = await virtualTourService.updateVirtualTour(id, req.body, req.user.id, req.user.role_id);
    
    res.json({
      success: true,
      message: 'Virtual tour berhasil diupdate',
      data: tour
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

const deleteVirtualTour = async (req, res) => {
  try {
    const { id } = req.params;
    await virtualTourService.deleteVirtualTour(id, req.user.id, req.user.role_id);
    
    res.json({
      success: true,
      message: 'Virtual tour berhasil dihapus'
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

export default {
  getAllVirtualTours,
  getVirtualTourById,
  createVirtualTour,
  updateVirtualTour,
  deleteVirtualTour
};