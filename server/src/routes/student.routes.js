import { Router } from 'express';
import { getStudents } from '../controllers/student.controller.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();
router.get('/', requireAuth, getStudents);

export default router;
