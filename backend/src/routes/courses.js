import express from 'express';
import { auth } from '../middleware/auth.js';
import { restrictTo } from '../middleware/rbac.js';
import { courseController } from '../controllers/courseController.js';
import { uploadToCloudinary } from '../middleware/upload.js';

const router = express.Router();

// Handle multiple video uploads for sections and lessons
const uploadMultiple = (req, res, next) => {
  const files = req.files || {};
  req.cloudinaryUrls = {};
  Object.keys(files).forEach((key) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'eduzone', resource_type: 'video' },
      (error, result) => {
        if (error) return next(new AppError('Failed to upload video', 500));
        req.cloudinaryUrls[key] = result.secure_url;
        if (Object.keys(req.cloudinaryUrls).length === Object.keys(files).length) next();
      }
    );
    streamifier.createReadStream(files[key].data).pipe(stream);
  });
  if (!Object.keys(files).length) next();
};

router.post('/', auth, restrictTo('instructor'), uploadMultiple, courseController.createCourse);
router.get('/', auth, courseController.getCourses);
router.get('/:id', auth, courseController.getCourse);
router.put('/:id', auth, restrictTo('instructor'), uploadMultiple, courseController.updateCourse);
router.delete('/:id', auth, restrictTo('instructor', 'admin'), courseController.deleteCourse);

export default router;