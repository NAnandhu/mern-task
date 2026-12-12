import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import List from '../models/List.js';

const signToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

export const registerUser = async ({ name, email, password }) => {
  const existing = await User.findOne({ email: email.toLowerCase().trim() });
  if (existing) {
    const error = new Error('An account with this email already exists');
    error.statusCode = 409;
    error.publicMessage = 'Unable to register';
    throw error;
  }
  const hashedPassword = await bcrypt.hash(password, 12);
  const user = await User.create({ name: name.trim(), email: email.toLowerCase().trim(), password: hashedPassword });
  await List.insertMany([
    { userId: user._id, name: 'Daily Routine' },
    { userId: user._id, name: 'Study' }
  ]);
  return { token: signToken(user._id), user: { id: user._id, name: user.name, email: user.email } };
};

export const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');
  if (!user || !(await bcrypt.compare(password, user.password))) {
    const error = new Error('Invalid email or password');
    error.statusCode = 401;
    error.publicMessage = 'Unable to login';
    throw error;
  }
  return { token: signToken(user._id), user: { id: user._id, name: user.name, email: user.email } };
};
