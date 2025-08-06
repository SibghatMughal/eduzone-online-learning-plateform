import { courseService } from '../services/courseService.js';
import { courseSchema } from '../utils/validator.js';
import { uploadToCloudinary } from '../middleware/upload.js';
import { AppError } from '../utils/error.js';

const courseController = {
  async createCourse(req, res, next) {
    try {
      const { error } = courseSchema.validate(req.body);
      if (error) throw new AppError(error.details[0].message, 400);
      // get sections realted course how this will look like 

      const sections = JSON.parse(req.body.sections || '[]').map((section, sectionIndex) => ({
        ...section,
        lessons: section.lessons.map((lesson, lessonIndex) => ({
          ...lesson,
          videoUrl: req.files[`sections[${sectionIndex}].lessons[${lessonIndex}].video`] ? req.cloudinaryUrls[`sections[${sectionIndex}].lessons[${lessonIndex}].video`] : lesson.videoUrl,
        })),
      }));

      const course = await courseService.createCourse({
        ...req.body,
        sections,
        instructor: req.user.id,
      });
      res.status(201).json(course);
    } catch (error) {
      next(error);
    }
  },

  async getCourses(req, res, next) {
    try {
      const courses = await courseService.getCourses(req.query);
      res.status(200).json(courses);
    } catch (error) {
      next(error);
    }
  },

  async getCourse(req, res, next) {
    try {
      const course = await courseService.getCourse(req.params.id, req.user);
      res.status(200).json(course);
    } catch (error) {
      next(error);
    }
  },

  async updateCourse(req, res, next) {
    try {
      const { error } = courseSchema.validate(req.body);
      if (error) throw new AppError(error.details[0].message, 400);

      const sections = JSON.parse(req.body.sections || '[]').map((section, sectionIndex) => ({
        ...section,
        lessons: section.lessons.map((lesson, lessonIndex) => ({
          ...lesson,
          videoUrl: req.files[`sections[${sectionIndex}].lessons[${lessonIndex}].video`] ? req.cloudinaryUrls[`sections[${sectionIndex}].lessons[${lessonIndex}].video`] : lesson.videoUrl,
        })),
      }));

      const course = await courseService.updateCourse(req.params.id, { ...req.body, sections }, req.user);
      res.status(200).json(course);
    } catch (error) {
      next(error);
    }
  },

  async deleteCourse(req, res, next) {
    try {
      const result = await courseService.deleteCourse(req.params.id, req.user);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  },
};

export { courseController };