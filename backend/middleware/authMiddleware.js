const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Login required (token missing)' });
  }

  try {
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { id, role, full_name }
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
};

const requireUploaderRole = (req, res, next) => {
  if (!['admin', 'teacher', 'contributor'].includes(req.user.role)) {
    return res.status(403).json({ error: 'Upload permission denied' });
  }
  next();
};

module.exports = { protect, requireUploaderRole };
