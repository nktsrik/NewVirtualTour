// src/middleware/auth.middleware.js
import jwt from 'jsonwebtoken';
import authRepository from '../repositories/auth.repository.js';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access token diperlukan'
      });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    
    // Verify user still exists
    const user = await authRepository.findById(decoded.id);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User tidak ditemukan'
      });
    }

    req.user = {
      id: user.id,
      email: user.email,
      role: user.role, // String role from database
      role_id: user.role_id, // Integer role_id if exists
      role_name: user.role_name // Role name if exists
    };
    
    console.log('Authenticated user:', req.user);

    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Token sudah expired'
      });
    }
    
    return res.status(403).json({
      success: false,
      message: 'Token tidak valid'
    });
  }
};

const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'User tidak terautentikasi'
      });
    }

    if (!roles.includes(req.user.role_id)) {
      return res.status(403).json({
        success: false,
        message: 'Akses ditolak. Role tidak memiliki izin'
      });
    }

    next();
  };
};

export { authenticateToken, authorizeRoles };