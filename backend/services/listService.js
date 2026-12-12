import List from '../models/List.js';
import Task from '../models/Task.js';

const ensureOwned = async (userId, id) => {
  const list = await List.findOne({ _id: id, userId });
  if (!list) {
    const error = new Error('List not found');
    error.statusCode = 404;
    error.publicMessage = 'List unavailable';
    throw error;
  }
  return list;
};

export const getLists = async (userId) => {
  const lists = await List.find({ userId }).sort({ createdAt: 1 });
  return Promise.all(lists.map(async (list) => ({
    ...list.toObject(),
    taskCount: await Task.countDocuments({ userId, listId: list._id })
  })));
};

export const createList = async (userId, name) => {
  if (!name?.trim()) {
    const error = new Error('List name is required');
    error.statusCode = 400;
    throw error;
  }
  return List.create({ userId, name: name.trim() });
};

export const updateList = async (userId, id, name) => {
  await ensureOwned(userId, id);
  if (!name?.trim()) {
    const error = new Error('List name is required');
    error.statusCode = 400;
    throw error;
  }
  return List.findOneAndUpdate({ _id: id, userId }, { name: name.trim() }, { new: true, runValidators: true });
};

export const deleteList = async (userId, id) => {
  await ensureOwned(userId, id);
  await Task.updateMany({ userId, listId: id }, { $set: { listId: null } });
  await List.findOneAndDelete({ _id: id, userId });
};
