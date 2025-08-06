import express from 'express';
import { auth } from '../middleware/auth.js';
import { restrictTo } from '../middleware/rbac.js';
import { adminController } from '../controllers/adminController.js';

const router = express.Router();

router.use(auth, restrictTo('admin'));
router.get('/users', adminController.getUsers);
router.put('/users/:id', adminController.updateUser);
router.get('/courses', adminController.getCourses);
router.put('/courses/:id/approve', adminController.approveCourse);

export default router;