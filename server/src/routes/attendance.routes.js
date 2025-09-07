import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { submitAttendance, getSummary } from '../controllers/attendance.controller.js';

const router = Router();
router.post('/', requireAuth, submitAttendance);
router.get('/summary', requireAuth, getSummary);

export default router;
