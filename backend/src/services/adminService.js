import User from '../models/User.js';
import Course from '../models/Course.js';
import { AppError } from '../utils/error.js';

const adminService = {
  async getUsers({ page = 1, limit = 10 }) {
    return User.find().select('-password').skip((page - 1) * limit).limit(limit);
  },

  async updateUser(userId, { role, isBanned }) {
    const user = await User.findByIdAndUpdate(userId, { role, isBanned }, { new: true }).select('-password');
    if (!user) throw new AppError('User not found', 404);
    return user;
  },

  async getCourses({ page = 1, limit = 10 }) {
    return Course.find()
      .populate('instructor', 'username')
      .skip((page - 1) * limit)
      .limit(limit);
  },

  async approveCourse(courseId) {
    const course = await Course.findByIdAndUpdate(courseId, { isPublished: true }, { new: true });
    if (!course) throw new AppError('Course not found', 404);
    return course;
  },
};

export { adminService };