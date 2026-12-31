const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, './.env') });

const express = require('express');
const cors = require('cors');
const fs = require('fs');

const authRoutes = require('./routes/authRoutes');
const materialRoutes = require('./routes/materialRoutes');

const app = express();
app.use(cors());
app.use(express.json());

const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
app.use('/uploads', express.static(uploadDir));

app.use('/api/auth', authRoutes);
app.use('/api/materials', materialRoutes);

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(400).json({ error: err.message || 'Request failed' });
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`RKStudypoint API running on http://localhost:${PORT}`);
});
