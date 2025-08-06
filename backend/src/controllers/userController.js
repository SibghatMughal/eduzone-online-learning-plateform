import { userService } from '../services/userService.js';
import { uploadToCloudinary } from '../middleware/upload.js';
import { AppError } from '../utils/error.js';

const userController = {
  async getUser(req, res, next) {
    try {
      const user = await userService.getUser(req.params.id);
      res.status(200).json(user);
    } catch (error) {
      next(error);
    }
  },

  async updateUser(req, res, next) {
    try {
      const user = await userService.updateUser(req.params.id, { bio: req.body.bio, avatar: req.cloudinaryUrl }, req.user);
      res.status(200).json(user);
    } catch (error) {
      next(error);
    }
  },

  async deleteUser(req, res, next) {
    try {
      const result = await userService.deleteUser(req.params.id, req.user);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  },
};

export { userController };