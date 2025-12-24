// src/routes/lokasi.route.js
import express from 'express';
import lokasiController from '../controllers/lokasi.controller.js';
import { authenticateToken } from '../middleware/auth.middleware.js';

const router = express.Router();

// Public routes
router.get('/', lokasiController.getAllLokasi);
router.get('/kategori', lokasiController.getKategoriLokasi);
router.get('/:id', lokasiController.getLokasiById);

// Protected routes (perlu login)
router.post('/', authenticateToken, lokasiController.createLokasi);
router.put('/:id', authenticateToken, lokasiController.updateLokasi);
router.delete('/:id', authenticateToken, lokasiController.deleteLokasi);

export default router;