import User from '../models/User.js';
import { AppError } from '../utils/error.js';

const userService = {
  async getUser(userId) {
    const user = await User.findById(userId).select('-password');
    if (!user) throw new AppError('User not found', 404);
    return user;
  },

  async updateUser(userId, { bio, avatar }, requestingUser) {
    if (userId !== requestingUser.id) throw new AppError('Unauthorized', 403);
    const user = await User.findByIdAndUpdate(userId, { bio, avatar }, { new: true }).select('-password');
    if (!user) throw new AppError('User not found', 404);
    return user;
  },

  async deleteUser(userId, requestingUser) {
    if (userId !== requestingUser.id && requestingUser.role !== 'admin') {
      throw new AppError('Unauthorized', 403);
    }
    const user = await User.findByIdAndDelete(userId);
    if (!user) throw new AppError('User not found', 404);
    return { message: 'User deleted' };
  },
};

export { userService };