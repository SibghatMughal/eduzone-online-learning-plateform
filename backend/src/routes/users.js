import express from 'express';
import { auth } from '../middleware/auth.js';
import { userController } from '../controllers/userController.js';
import { uploadToCloudinary } from '../middleware/upload.js';

const router = express.Router();

router.get('/:id', auth, userController.getUser);
router.put('/:id', auth, uploadToCloudinary('avatar'), userController.updateUser);
router.delete('/:id', auth, userController.deleteUser);

export default router;