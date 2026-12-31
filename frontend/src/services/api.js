const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001';

// Helper: JWT token headers generate karne ke liye
const getAuthHeaders = (isFormData = false) => {
  const token = localStorage.getItem('rk_token');
  const headers = {};

  if (!isFormData) {
    headers['Content-Type'] = 'application/json';
  }
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

// Helper: Relative (/uploads/...) ya full URLs ko resolve karne ke liye
export const resolveAssetUrl = (url) => {
  if (!url) return '';
  return url.startsWith('http') ? url : `${API_BASE}${url}`;
};

// ==========================================
// 1. Auth APIs (Register & Login)
// ==========================================
export const registerUser = async (userData) => {
  const res = await fetch(`${API_BASE}/api/auth/register`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(userData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Registration failed');
  return data;
};

export const loginUser = async (credentials) => {
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(credentials),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Invalid email or password');
  return data; // { token, user }
};

// ==========================================
// 2. Study Materials APIs (Notes, PYQs, Videos)
// ==========================================
export const fetchMaterials = async ({
  classNum,
  board = 'ALL',
  medium = 'ALL',
  materialType = 'ALL',
  subject = 'ALL',
  search = '',
} = {}) => {
  const params = new URLSearchParams();

  if (classNum) params.append('classNum', classNum);
  if (board && board !== 'ALL') params.append('board', board);
  if (medium && medium !== 'ALL') params.append('medium', medium);
  if (materialType && materialType !== 'ALL') params.append('materialType', materialType);
  if (subject && subject !== 'ALL') params.append('subject', subject);
  if (search.trim()) params.append('search', search.trim());

  const res = await fetch(`${API_BASE}/api/materials?${params.toString()}`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to fetch study materials');
  return Array.isArray(data) ? data : [];
};

export const uploadMaterial = async (formData) => {
  // formData ek FormData() instance hona chahiye (pdfFile + fields ke saath)
  const res = await fetch(`${API_BASE}/api/materials`, {
    method: 'POST',
    headers: getAuthHeaders(true),
    body: formData,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Upload failed');
  return data;
};

export const deleteMaterial = async (id, adminKey) => {
  const res = await fetch(`${API_BASE}/api/materials/${id}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      'x-admin-key': adminKey,
    },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Delete failed');
  return data;
};

