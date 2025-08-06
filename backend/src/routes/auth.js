import express from 'express';
import { authController } from '../controllers/authController.js';
import { uploadToCloudinary } from '../middleware/upload.js';

const router = express.Router();

router.post('/signup', uploadToCloudinary('avatar'), authController.signup);
router.post('/login', authController.login);

export default router;