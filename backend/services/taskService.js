import Task from '../models/Task.js';
import List from '../models/List.js';

const ensureOwned = async (TaskModel, id, userId) => {
  const item = await TaskModel.findOne({ _id: id, userId });
  if (!item) {
    const error = new Error('Task not found');
    error.statusCode = 404;
    error.publicMessage = 'Task unavailable';
    throw error;
  }
  return item;
};

export const getTasks = async (userId, query = {}) => {
  const filter = { userId };
  if (query.status && ['pending', 'completed'].includes(query.status)) filter.status = query.status;
  if (query.listId) filter.listId = query.listId;
  if (query.date) {
    const start = new Date(`${query.date}T00:00:00.000Z`);
    const end = new Date(`${query.date}T23:59:59.999Z`);
    filter.$or = [
      { dueDate: { $gte: start, $lte: end } },
      { dueDate: null }
    ];
  }
  if (query.search) filter.title = { $regex: query.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
  return Task.find(filter).populate('listId', 'name').sort({ createdAt: -1 });
};

export const getTask = async (userId, id) => ensureOwned(Task, id, userId).then((task) => task.populate('listId', 'name'));

export const createTask = async (userId, data) => {
  if (data.listId) {
    const list = await List.findOne({ _id: data.listId, userId });
    if (!list) {
      const error = new Error('Selected list was not found');
      error.statusCode = 400;
      error.publicMessage = 'Unable to create task';
      throw error;
    }
  }
  return Task.create({ ...data, title: data.title.trim(), description: data.description.trim(), userId });
};

export const updateTask = async (userId, id, data) => {
  await ensureOwned(Task, id, userId);
  if (data.listId) {
    const list = await List.findOne({ _id: data.listId, userId });
    if (!list) {
      const error = new Error('Selected list was not found');
      error.statusCode = 400;
      throw error;
    }
  }
  return Task.findOneAndUpdate({ _id: id, userId }, data, { new: true, runValidators: true }).populate('listId', 'name');
};

export const updateTaskStatus = async (userId, id, status) => {
  await ensureOwned(Task, id, userId);
  if (!['pending', 'completed'].includes(status)) {
    const error = new Error('Status must be pending or completed');
    error.statusCode = 400;
    throw error;
  }
  return Task.findOneAndUpdate({ _id: id, userId }, { status }, { new: true }).populate('listId', 'name');
};

export const deleteTask = async (userId, id) => {
  await ensureOwned(Task, id, userId);
  await Task.findOneAndDelete({ _id: id, userId });
};
