// src/repositories/virtualTour.repository.js
import db from '../config/database.js';

const getAllVirtualTours = async (filters = {}) => {
  try {
    let query = `
      SELECT vt.*, l.nama AS lokasi_nama, s.nama AS status_nama, u.nama AS created_by_nama
      FROM virtual_tour vt
      LEFT JOIN lokasi l ON vt.lokasi_id = l.id
      LEFT JOIN status s ON vt.status_id = s.id
      LEFT JOIN users u ON vt.created_by = u.id
      WHERE 1=1
    `;
    
    const params = [];
    let paramCount = 0;

    if (filters.lokasi_id) {
      paramCount++;
      query += ` AND vt.lokasi_id = $${paramCount}`;
      params.push(filters.lokasi_id);
    }

    if (filters.status_id) {
      paramCount++;
      query += ` AND vt.status_id = $${paramCount}`;
      params.push(filters.status_id);
    }

    query += ` ORDER BY vt.created_at DESC`;

    const result = await db.query(query, params);
    return result.rows;
  } catch (error) {
    console.error('Error in getAllVirtualTours:', error);
    throw new Error('Gagal mengambil daftar virtual tour');
  }
};

const getVirtualTourById = async (id) => {
  try {
    // Get virtual tour detail
    const tourResult = await db.query(`
      SELECT vt.*, l.nama AS lokasi_nama, s.nama AS status_nama, u.nama AS created_by_nama
      FROM virtual_tour vt
      LEFT JOIN lokasi l ON vt.lokasi_id = l.id
      LEFT JOIN status s ON vt.status_id = s.id
      LEFT JOIN users u ON vt.created_by = u.id
      WHERE vt.id = $1
    `, [id]);
    
    if (tourResult.rows.length === 0) {
      return null;
    }

    const tour = tourResult.rows[0];

    // Get hotspots
    const hotspotsResult = await db.query(`
      SELECT h.*, vt_target.nama AS target_tour_nama
      FROM hotspots h
      LEFT JOIN virtual_tour vt_target ON h.target_tour_id = vt_target.id
      WHERE h.virtual_tour_id = $1
      ORDER BY h.created_at ASC
    `, [id]);

    // Get info points
    const infoPointsResult = await db.query(`
      SELECT * FROM info_points 
      WHERE virtual_tour_id = $1
      ORDER BY created_at ASC
    `, [id]);

    tour.hotspots = hotspotsResult.rows;
    tour.info_points = infoPointsResult.rows;

    return tour;
  } catch (error) {
    console.error('Error in getVirtualTourById:', error);
    throw new Error('Gagal mengambil detail virtual tour');
  }
};

const createVirtualTour = async (tourData) => {
  const client = await db.connect();
  try {
    console.log('Creating virtual tour with data:', tourData);
    await client.query('BEGIN');
    
    const result = await client.query(`
      INSERT INTO virtual_tour (nama, deskripsi, image_path, pitch, yaw, hfov, is_default, lokasi_id, status_id, created_by, created_at)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, CURRENT_TIMESTAMP)
      RETURNING *
    `, [
      tourData.nama,
      tourData.deskripsi,
      tourData.image_path,
      tourData.pitch || 0,
      tourData.yaw || 0,
      tourData.hfov || 100,
      tourData.is_default || false,
      tourData.lokasi_id,
      tourData.status_id || 1, // Default draft
      tourData.created_by
    ]);
    
    console.log('Virtual tour created successfully:', result.rows[0]);
    await client.query('COMMIT');
    return result.rows[0];
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Database error details:', {
      message: error.message,
      code: error.code,
      detail: error.detail,
      constraint: error.constraint,
      table: error.table,
      column: error.column
    });
    console.error('Tour data that failed:', tourData);
    throw new Error('Gagal membuat virtual tour baru');
  } finally {
    client.release();
  }
};

const updateVirtualTour = async (id, tourData) => {
  const client = await db.connect();
  try {
    await client.query('BEGIN');
    
    const result = await client.query(`
      UPDATE virtual_tour 
      SET nama = $1, deskripsi = $2, image_path = $3, pitch = $4, yaw = $5, 
          hfov = $6, is_default = $7, lokasi_id = $8, status_id = $9, updated_at = CURRENT_TIMESTAMP
      WHERE id = $10
      RETURNING *
    `, [
      tourData.nama,
      tourData.deskripsi,
      tourData.image_path,
      tourData.pitch,
      tourData.yaw,
      tourData.hfov,
      tourData.is_default,
      tourData.lokasi_id,
      tourData.status_id,
      id
    ]);
    
    await client.query('COMMIT');
    return result.rows[0];
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error in updateVirtualTour:', error);
    throw new Error('Gagal mengupdate virtual tour');
  } finally {
    client.release();
  }
};

const deleteVirtualTour = async (id) => {
  try {
    const result = await db.query('DELETE FROM virtual_tour WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
  } catch (error) {
    console.error('Error in deleteVirtualTour:', error);
    throw new Error('Gagal menghapus virtual tour');
  }
};

export default {
  getAllVirtualTours,
  getVirtualTourById,
  createVirtualTour,
  updateVirtualTour,
  deleteVirtualTour
};