// src/repositories/auth.repository.js
import db from '../config/database.js';

const findByEmail = async (email) => {
  try {
    const result = await db.query(
      `SELECT u.*, r.nama AS role_name 
       FROM users u 
       LEFT JOIN roles r ON u.role_id = r.id 
       WHERE u.email = $1`,
      [email]
    );
    console.log('findByEmail result:', result.rows[0]); // Debug log
    return result.rows[0];
  } catch (error) {
    console.error('Error in findByEmail:', error);
    throw new Error('Gagal mencari user berdasarkan email');
  }
};

const findById = async (id) => {
  try {
    const result = await db.query(
      `SELECT u.*, r.nama AS role_name 
       FROM users u 
       LEFT JOIN roles r ON u.role_id = r.id 
       WHERE u.id = $1`,
      [id]
    );
    return result.rows[0];
  } catch (error) {
    console.error('Error in findById:', error);
    throw new Error('Gagal mencari user berdasarkan ID');
  }
};

const create = async (userData) => {
  const client = await db.connect();
  try {
    await client.query('BEGIN');
    
    const result = await client.query(
      `INSERT INTO users (nama, email, password, role_id, created_at)
       VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP)
       RETURNING id, nama, email, role_id`,
      [userData.nama, userData.email, userData.password, userData.role_id]
    );
    
    // Get role name
    const roleResult = await client.query(
      `SELECT nama AS role_name FROM roles WHERE id = $1`,
      [userData.role_id]
    );
    
    await client.query('COMMIT');
    
    return {
      ...result.rows[0],
      role_name: roleResult.rows[0]?.role_name
    };
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error in create:', error);
    throw new Error('Gagal membuat user baru');
  } finally {
    client.release();
  }
};

const saveRefreshToken = async (userId, refreshToken) => {
  const client = await db.connect();
  try {
    await client.query('BEGIN');
    
    // Delete existing refresh tokens for this user
    await client.query(
      `DELETE FROM refresh_tokens WHERE user_id = $1`,
      [userId]
    );
    
    // Insert new refresh token
    await client.query(
      `INSERT INTO refresh_tokens (user_id, token, expires_at, created_at)
       VALUES ($1, $2, NOW() + INTERVAL '7 days', CURRENT_TIMESTAMP)`,
      [userId, refreshToken]
    );
    
    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error in saveRefreshToken:', error);
    throw new Error('Gagal menyimpan refresh token');
  } finally {
    client.release();
  }
};

const findRefreshToken = async (refreshToken) => {
  try {
    const result = await db.query(
      `SELECT * FROM refresh_tokens 
       WHERE token = $1 AND expires_at > NOW()`,
      [refreshToken]
    );
    return result.rows[0];
  } catch (error) {
    console.error('Error in findRefreshToken:', error);
    throw new Error('Gagal mencari refresh token');
  }
};

const updateRefreshToken = async (oldToken, newToken) => {
  const client = await db.connect();
  try {
    await client.query('BEGIN');
    
    const result = await client.query(
      `UPDATE refresh_tokens 
       SET token = $1, expires_at = NOW() + INTERVAL '7 days', updated_at = CURRENT_TIMESTAMP
       WHERE token = $2
       RETURNING *`,
      [newToken, oldToken]
    );
    
    await client.query('COMMIT');
    return result.rows[0];
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error in updateRefreshToken:', error);
    throw new Error('Gagal memperbarui refresh token');
  } finally {
    client.release();
  }
};

const deleteRefreshToken = async (refreshToken) => {
  try {
    await db.query(
      `DELETE FROM refresh_tokens WHERE token = $1`,
      [refreshToken]
    );
  } catch (error) {
    console.error('Error in deleteRefreshToken:', error);
    throw new Error('Gagal menghapus refresh token');
  }
};

const updateGoogleId = async (userId, googleId) => {
  try {
    await db.query(
      `UPDATE users SET google_id = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2`,
      [googleId, userId]
    );
  } catch (error) {
    console.error('Error in updateGoogleId:', error);
    throw new Error('Gagal update Google ID');
  }
};

export default {
  findByEmail,
  findById,
  create,
  updateGoogleId,
  saveRefreshToken,
  findRefreshToken,
  updateRefreshToken,
  deleteRefreshToken
};