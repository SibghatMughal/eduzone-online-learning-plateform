import Course from '../models/Course.js';
import Enrollment from '../models/Enrollment.js';
import { AppError } from '../utils/error.js';

const enrollmentService = {
  async enroll({ courseId, studentId }) {
    const course = await Course.findById(courseId);
    if (!course || !course.isPublished) throw new AppError('Course not found or not published', 404);

    const existingEnrollment = await Enrollment.findOne({ student: studentId, course: courseId });
    if (existingEnrollment) throw new AppError('Already enrolled', 400);

    // In a real app, integrate payment gateway here for non-free courses
    if (course.price > 0) {
      // Placeholder for payment processing
      console.log('Payment processing for course:', courseId);
    }

    const enrollment = await Enrollment.create({ student: studentId, course: courseId, progress: [] });
    return enrollment;
  },

  async getEnrollments(studentId) {
    return Enrollment.find({ student: studentId })
      .populate('course', 'title description')
      .populate('student', 'username');
  },

  async getEnrollment(enrollmentId, user) {
    const enrollment = await Enrollment.findById(enrollmentId)
      .populate('course')
      .populate('student', 'username');
    if (!enrollment) throw new AppError('Enrollment not found', 404);
    if (enrollment.student.toString() !== user.id && user.role !== 'instructor' && user.role !== 'admin') {
      throw new AppError('Unauthorized', 403);
    }
    return enrollment;
  },

  async updateProgress(enrollmentId, { lessonId, completed }, user) {
    const enrollment = await Enrollment.findById(enrollmentId);
    if (!enrollment) throw new AppError('Enrollment not found', 404);
    if (enrollment.student.toString() !== user.id) throw new AppError('Unauthorized', 403);

    const progressIndex = enrollment.progress.findIndex((p) => p.lessonId === lessonId);
    if (progressIndex >= 0) {
      enrollment.progress[progressIndex].completed = completed;
      enrollment.progress[progressIndex].completedAt = completed ? new Date() : null;
    } else {
      enrollment.progress.push({ lessonId, completed, completedAt: completed ? new Date() : null });
    }

    await enrollment.save();
    return enrollment;
  },
};

export { enrollmentService };