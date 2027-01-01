const multer = require('multer');

// Cloud (Supabase Storage) par bhejne ke liye file ko RAM buffer mein rakhein
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  if (file.mimetype === 'application/pdf') {
    cb(null, true);
  } else {
    cb(new Error('Only PDF (.pdf) files are allowed!'), false);
  }
};

module.exports = multer({
  storage,
  fileFilter,
  limits: { fileSize: 25 * 1024 * 1024 }, // 25MB max
});
