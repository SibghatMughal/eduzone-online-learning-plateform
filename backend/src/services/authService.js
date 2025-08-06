import bcrypt from 'bcrypt';
import User from '../models/User.js';
import { generateToken } from '../config/auth.js';
import { AppError } from '../utils/error.js';

const authService = {
  async signup({ email, password, username, bio, avatar }) {
    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) throw new AppError('User already exists', 400);

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ email, password: hashedPassword, username, bio, avatar });

    const token = generateToken({ id: user._id, email: user.email, role: user.role });

    return { user: { id: user._id, email, username, role: user.role, avatar, bio }, token };
  },

  async login({ email, password }) {
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new AppError('Invalid credentials', 401);
    }
    if (user.isBanned) throw new AppError('User is banned', 403);

    const token = generateToken({ id: user._id, email: user.email, role: user.role });

    return { user: { id: user._id, email, username: user.username, role: user.role, avatar: user.avatar, bio: user.bio }, token };
  },
};

export { authService };