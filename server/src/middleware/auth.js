import { verifyToken } from '../utils/jwt.js';
import Teacher from '../models/Teacher.js';

export const requireAuth = async (req, res, next) => {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) return res.status(401).json({ error: 'Unauthorized' });
    const decoded = verifyToken(token);
    const teacher = await Teacher.findById(decoded.id);
    if (!teacher) return res.status(401).json({ error: 'Invalid token' });
    req.user = { id: teacher._id, email: teacher.email, name: teacher.name };
    next();
  } catch (err) {
    err.status = 401;
    next(err);
  }
};
