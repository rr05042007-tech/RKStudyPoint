const express = require('express');
const router = express.Router();
const upload = require('../middleware/uploadMiddleware');
const { getMaterials, createMaterial, deleteMaterial } = require('../controllers/materialController');

router.get('/', getMaterials);
router.post('/', upload.single('pdfFile'), createMaterial);
router.delete('/:id', deleteMaterial);

module.exports = router;
