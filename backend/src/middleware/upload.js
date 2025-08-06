import { cloudinary } from '../config/cloudinary.js';
import { AppError } from '../utils/error.js';
import streamifier from 'streamifier';

const uploadToCloudinary = (fieldName) => {
  return (req, res, next) => {
    if (!req.files || !req.files[fieldName]) return next();

    const file = req.files[fieldName];
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'eduzone', resource_type: 'video' },
      (error, result) => {
        if (error) return next(new AppError('Failed to upload file', 500));
        req.cloudinaryUrl = result.secure_url;
        next();
      }
    );
    streamifier.createReadStream(file.data).pipe(stream);
  };
};

export { uploadToCloudinary };