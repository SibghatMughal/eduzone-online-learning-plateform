import Course from '../models/Course.js';
import { AppError } from '../utils/error.js';

const courseService = {
  async createCourse({ title, description, price, sections, instructor }) {
    const course = await Course.create({ title, description, price, sections, instructor });
    return course;
  },

  async getCourses({ page = 1, limit = 10 }) {
    return Course.find({ isPublished: true })
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .populate('instructor', 'username avatar');
  },

  async getCourse(courseId, user) {
    const course = await Course.findById(courseId).populate('instructor', 'username avatar');
    if (!course) throw new AppError('Course not found', 404);
    if (!course.isPublished && user.role !== 'instructor' && user.role !== 'admin' && course.instructor.toString() !== user.id) {
      throw new AppError('Course not accessible', 403);
    }
    return course;
  },

  async updateCourse(courseId, { title, description, price, sections }, user) {
    const course = await Course.findById(courseId);
    if (!course) throw new AppError('Course not found', 404);
    if (course.instructor.toString() !== user.id && user.role !== 'admin') {
      throw new AppError('Unauthorized', 403);
    }
    return Course.findByIdAndUpdate(courseId, { title, description, price, sections }, { new: true });
  },

  async deleteCourse(courseId, user) {
    const course = await Course.findById(courseId);
    if (!course) throw new AppError('Course not found', 404);
    if (course.instructor.toString() !== user.id && user.role !== 'admin') {
      throw new AppError('Unauthorized', 403);
    }
    await Course.findByIdAndDelete(courseId);
    return { message: 'Course deleted' };
  },
};

export { courseService };