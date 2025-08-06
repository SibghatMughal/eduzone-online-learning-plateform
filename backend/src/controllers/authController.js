import { authService } from '../services/authService.js';
import { signupSchema, loginSchema } from '../utils/validator.js';
import { uploadToCloudinary } from '../middleware/upload.js';
import { AppError } from '../utils/error.js';

const authController = {
  async signup(req, res, next) {
    try {
      const { error } = signupSchema.validate(req.body);
      if (error) throw new AppError(error.details[0].message, 400);

      const { user, token } = await authService.signup({
        ...req.body,
        avatar: req.cloudinaryUrl,
      });
      res.status(201).json({ user, token });
    } catch (error) {
      next(error);
    }
  },

  async login(req, res, next) {
    try {
      const { error } = loginSchema.validate(req.body);
      if (error) throw new AppError(error.details[0].message, 400);

      const { user, token } = await authService.login(req.body);
      res.status(200).json({ user, token });
    } catch (error) {
      next(error);
    }
  },
};

export { authController };