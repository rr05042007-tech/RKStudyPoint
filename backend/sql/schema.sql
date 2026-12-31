-- ==========================================
-- RKStudypoint Database Schema (PostgreSQL)
-- ==========================================

-- 1. Database create karne ke liye (agar pehle se nahi bana hai)
-- CREATE DATABASE rkstudypoint;

-- Note: pgAdmin mein 'rkstudypoint' database select karke neeche ka script run karein

-- Purani tables clean karne ke liye (fresh setup ke waqt)
DROP TABLE IF EXISTS study_materials CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- ==========================================
-- 2. Users Table (Admin, Teachers, Contributors, Students)
-- ==========================================
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'contributor' 
        CHECK (role IN ('admin', 'teacher', 'contributor', 'student')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- 3. Study Materials Table (Notes, PYQs, PDFs & Video Lectures)
-- ==========================================
CREATE TABLE study_materials (
    id SERIAL PRIMARY KEY,
    uploaded_by INT REFERENCES users(id) ON DELETE SET NULL,

    -- Class, Board & Medium Filtering
    class_num INT NOT NULL CHECK (class_num BETWEEN 8 AND 12),
    board VARCHAR(20) NOT NULL,          -- e.g., 'CBSE', 'RBSE', 'ICSE'
    medium VARCHAR(20) NOT NULL,         -- e.g., 'English', 'Hindi'
    material_type VARCHAR(20) NOT NULL 
        CHECK (material_type IN ('NOTES', 'PYQ')),

    -- Subject & Topic Details
    subject_name VARCHAR(100) NOT NULL,  -- e.g., 'Science', 'Physics', 'Mathematics'
    topic_name VARCHAR(255) NOT NULL,    -- e.g., 'Chapter 1: Chemical Reactions'

    -- PDF Storage Info (Local SSD path ya Cloud URL)
    pdf_name VARCHAR(255),               -- e.g., 'Class10_Science_Ch1.pdf'
    pdf_url TEXT,                        -- e.g., 'http://localhost:5000/uploads/173556-file.pdf'

    -- Optional Video Lecture Link
    video_lecture_url TEXT,              -- e.g., 'https://youtube.com...'

    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,

    -- Kam se kam ek resource (PDF ya Video Link) hona zaroori hai
    CONSTRAINT check_resource_present CHECK (
        pdf_url IS NOT NULL OR video_lecture_url IS NOT NULL
    )
);

-- ==========================================
-- 4. Performance Indexes (Fast Search & Filtering)
-- ==========================================
CREATE INDEX idx_materials_filters ON study_materials(class_num, board, medium, material_type);
CREATE INDEX idx_materials_subject ON study_materials(subject_name);
CREATE INDEX idx_materials_uploaded_by ON study_materials(uploaded_by);
CREATE INDEX idx_users_email ON users(email);
