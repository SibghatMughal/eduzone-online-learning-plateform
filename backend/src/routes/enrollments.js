import express from 'express';
import { auth } from '../middleware/auth.js';
import { restrictTo } from '../middleware/rbac.js';
import { enrollmentController } from '../controllers/enrollmentController.js';

const router = express.Router();

router.post('/', auth, restrictTo('student'), enrollmentController.enroll);
router.get('/', auth, restrictTo('student'), enrollmentController.getEnrollments);
router.get('/:id', auth, enrollmentController.getEnrollment);
router.post('/:id/progress', auth, restrictTo('student'), enrollmentController.updateProgress);

export default router;