const pool = require('../config/db');
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);
const BUCKET_NAME = 'study-pdfs';

// 1. GET All Materials (Filtered)
const getMaterials = async (req, res) => {
  try {
    const { classNum, board, medium, materialType, search } = req.query;
    let query = `
      SELECT
        sm.*,
        COALESCE(u.full_name, 'RKStudypoint Team') AS uploaded_by_name
      FROM study_materials sm
      LEFT JOIN users u ON sm.uploaded_by = u.id
      WHERE 1=1
    `;
    const params = [];

    if (classNum) {
      params.push(classNum);
      query += ` AND sm.class_num = $${params.length}`;
    }
    if (board && board !== 'ALL') {
      params.push(board);
      query += ` AND sm.board = $${params.length}`;
    }
    if (medium && medium !== 'ALL') {
      params.push(medium);
      query += ` AND sm.medium = $${params.length}`;
    }
    if (materialType && materialType !== 'ALL') {
      params.push(materialType);
      query += ` AND sm.material_type = $${params.length}`;
    }
    if (search) {
      params.push(`%${search}%`);
      query += ` AND (sm.topic_name ILIKE $${params.length} OR sm.subject_name ILIKE $${params.length})`;
    }

    query += ' ORDER BY sm.created_at DESC';
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    console.error('GET error:', err.message);
    res.status(500).json({ error: 'Database fetch error' });
  }
};

// 2. POST Create New Material + Upload PDF to Supabase Cloud Storage
const createMaterial = async (req, res) => {
  try {
    const {
      uploader_name,
      class_num,
      board,
      medium,
      material_type,
      subject_name,
      topic_name,
      description,
      pages,
      badge_type,
      video_lecture_url,
    } = req.body;

    let uploaded_by = null;
    if (uploader_name && uploader_name.trim()) {
      const cleanEmail = `${uploader_name.trim().toLowerCase().replace(/\s+/g, '.')}@rkstudypoint.open`;
      const userRes = await pool.query(
        `INSERT INTO users (full_name, email, password_hash, role)
         VALUES ($1, $2, 'open_contributor', 'contributor')
         ON CONFLICT (email) DO UPDATE SET full_name = EXCLUDED.full_name
         RETURNING id`,
        [uploader_name.trim(), cleanEmail]
      );
      uploaded_by = userRes.rows[0].id;
    }

    let pdf_name = null;
    let pdf_url = null;

    if (req.file) {
      pdf_name = req.file.originalname;
      const safeFileName = `${Date.now()}-${req.file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_')}`;

      const { error: uploadError } = await supabase.storage
        .from(BUCKET_NAME)
        .upload(safeFileName, req.file.buffer, {
          contentType: 'application/pdf',
          upsert: false,
        });

      if (uploadError) {
        throw new Error(`Supabase Storage upload failed: ${uploadError.message}`);
      }

      const { data: publicData } = supabase.storage
        .from(BUCKET_NAME)
        .getPublicUrl(safeFileName);

      pdf_url = publicData.publicUrl;
    }

    const result = await pool.query(
      `INSERT INTO study_materials
        (uploaded_by, class_num, board, medium, material_type, subject_name, topic_name, description, pages, badge_type, pdf_name, pdf_url, video_lecture_url)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
       RETURNING *`,
      [
        uploaded_by,
        Number(class_num),
        board,
        medium,
        material_type,
        subject_name,
        topic_name,
        description || null,
        Number(pages) || 1,
        badge_type || 'Handmade',
        pdf_name,
        pdf_url,
        video_lecture_url || null,
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('POST error:', err.message);
    res.status(500).json({ error: err.message || 'Upload failed' });
  }
};

// 3. DELETE Material (From Supabase Storage + PostgreSQL)
const deleteMaterial = async (req, res) => {
  try {
    const adminKey = req.headers['x-admin-key'];
    if (!adminKey || adminKey !== process.env.ADMIN_SECRET_KEY) {
      return res.status(403).json({ error: 'Invalid Admin Key! Delete permission denied.' });
    }

    const { id } = req.params;
    const existing = await pool.query('SELECT * FROM study_materials WHERE id = $1', [id]);
    const item = existing.rows[0];

    if (!item) {
      return res.status(404).json({ error: 'Material not found' });
    }

    // Supabase Storage bucket se PDF file delete karein
    if (item.pdf_url && item.pdf_url.includes(`/${BUCKET_NAME}/`)) {
      const storagePath = item.pdf_url.split(`/${BUCKET_NAME}/`)[1];
      if (storagePath) {
        await supabase.storage.from(BUCKET_NAME).remove([storagePath]);
      }
    }

    // PostgreSQL se record delete karein
    await pool.query('DELETE FROM study_materials WHERE id = $1', [id]);
    res.json({ message: 'Unwanted material deleted successfully!' });
  } catch (err) {
    console.error('DELETE error:', err.message);
    res.status(500).json({ error: 'Delete failed' });
  }
};

module.exports = { getMaterials, createMaterial, deleteMaterial };
