import { enrollmentService } from '../services/enrollmentService.js';
import { enrollmentSchema, progressSchema } from '../utils/validator.js';
import { AppError } from '../utils/error.js';

const enrollmentController = {
  async enroll(req, res, next) {
    try {
      const { error } = enrollmentSchema.validate(req.body);
      if (error) throw new AppError(error.details[0].message, 400);

      const enrollment = await enrollmentService.enroll({ courseId: req.body.courseId, studentId: req.user.id });
      res.status(201).json(enrollment);
    } catch (error) {
      next(error);
    }
  },

  async getEnrollments(req, res, next) {
    try {
      const enrollments = await enrollmentService.getEnrollments(req.user.id);
      res.status(200).json(enrollments);
    } catch (error) {
      next(error);
    }
  },

  async getEnrollment(req, res, next) {
    try {
      const enrollment = await enrollmentService.getEnrollment(req.params.id, req.user);
      res.status(200).json(enrollment);
    } catch (error) {
      next(error);
    }
  },

  async updateProgress(req, res, next) {
    try {
      const { error } = progressSchema.validate(req.body);
      if (error) throw new AppError(error.details[0].message, 400);

      const enrollment = await enrollmentService.updateProgress(req.params.id, req.body, req.user);
      res.status(200).json(enrollment);
    } catch (error) {
      next(error);
    }
  },
};

export { enrollmentController };