import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { fileURLToPath } from 'url';
import User from '../models/User.js';
import List from '../models/List.js';
import Task from '../models/Task.js';

dotenv.config();

export const seedDatabase = async () => {
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(process.env.MONGODB_URI);
  }

  const email = 'demo@listify.app';
  let user = await User.findOne({ email });
  if (!user) {
    user = await User.create({
      name: 'Demo User',
      email,
      password: await bcrypt.hash('Password123!', 12)
    });
  }

  const listNames = ['Daily Routine', 'Study', 'Personal'];
  const lists = {};
  for (const name of listNames) {
    lists[name] = await List.findOneAndUpdate(
      { userId: user._id, name },
      { userId: user._id, name },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
  }

  const today = new Date();
  today.setUTCHours(12, 0, 0, 0);
  const demoTasks = [
    { title: 'Read', description: 'Read today’s study chapter', color: '#FFF4BD', listId: lists.Study._id, dueDate: today },
    { title: 'Plan tomorrow', description: 'Review priorities and plan the next day', color: '#E8F3FF', listId: lists['Daily Routine']._id, dueDate: today },
    { title: 'Morning exercise', description: 'Complete a 20-minute workout', color: '#DDF7E8', listId: lists['Daily Routine']._id, dueDate: today },
    { title: 'Review project notes', description: 'Organize recent project notes', color: '#FFE1EB', listId: lists.Personal._id, dueDate: today }
  ];

  for (const task of demoTasks) {
    await Task.findOneAndUpdate(
      { userId: user._id, title: task.title },
      { userId: user._id, status: 'pending', repeat: 'none', repeatDays: [], ...task },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
  }

  return { email, password: 'Password123!', name: user.name };
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  seedDatabase()
    .then(async (credentials) => {
      console.log(`Seed complete: ${credentials.email} / ${credentials.password}`);
      await mongoose.disconnect();
    })
    .catch(async (error) => {
      console.error(error);
      await mongoose.disconnect();
      process.exit(1);
    });
}
