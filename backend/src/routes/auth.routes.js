// src/routes/auth.routes.js
import express from 'express';
import authController from '../controllers/auth.controller.js';
import googleAuthController from '../controllers/googleAuth.controller.js';
import adminController from '../controllers/admin.controller.js';
import { authenticateToken } from '../middleware/auth.middleware.js';

const router = express.Router();

// Public routes
router.post('/register', authController.register); // Hanya untuk visitor
router.post('/login', authController.login); // Untuk pengelola & visitor
router.post('/google-login', googleAuthController.googleLogin); // Untuk admin
router.post('/refresh-token', authController.refreshToken);
router.post('/logout', authController.logout);

// Protected routes
router.get('/profile', authenticateToken, authController.getProfile);

// Admin only routes
router.post('/admin/create-pengelola', authenticateToken, adminController.createPengelola);
router.get('/admin/users', authenticateToken, adminController.getAllUsers);

export default router;