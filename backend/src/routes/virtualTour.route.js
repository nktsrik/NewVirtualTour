// src/routes/virtualTour.route.js
import express from 'express';
import virtualTourController from '../controllers/virtualTour.controller.js';
import { authenticateToken } from '../middleware/auth.middleware.js';
import uploadImage from '../utils/uploadimage.util.js';

const router = express.Router();

// Public routes
router.get('/', virtualTourController.getAllVirtualTours);
router.get('/:id', virtualTourController.getVirtualTourById);

// Protected routes (perlu login)
router.post('/', authenticateToken, uploadImage.single('image'), virtualTourController.createVirtualTour);
router.put('/:id', authenticateToken, uploadImage.single('image'), virtualTourController.updateVirtualTour);
router.delete('/:id', authenticateToken, virtualTourController.deleteVirtualTour);

export default router;