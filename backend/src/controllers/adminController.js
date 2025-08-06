import { adminService } from '../services/adminService.js';
import { AppError } from '../utils/error.js';

const adminController = {
  async getUsers(req, res, next) {
    try {
      const users = await adminService.getUsers(req.query);
      res.status(200).json(users);
    } catch (error) {
      next(error);
    }
  },

  async updateUser(req, res, next) {
    try {
      const user = await adminService.updateUser(req.params.id, req.body);
      res.status(200).json(user);
    } catch (error) {
      next(error);
    }
  },

  async getCourses(req, res, next) {
    try {
      const courses = await adminService.getCourses(req.query);
      res.status(200).json(courses);
    } catch (error) {
      next(error);
    }
  },

  async approveCourse(req, res, next) {
    try {
      const course = await adminService.approveCourse(req.params.id);
      res.status(200).json(course);
    } catch (error) {
      next(error);
    }
  },
};

export { adminController };