import { validateTask } from '../validators/validators.js';
import * as taskService from '../services/taskService.js';

export const getTasks = async (req, res, next) => {
  try {
    const data = await taskService.getTasks(req.user._id, req.query);
    res.json({ success: true, message: 'Tasks retrieved successfully', data });
  } catch (error) { next(error); }
};

export const getTask = async (req, res, next) => {
  try {
    const data = await taskService.getTask(req.user._id, req.params.id);
    res.json({ success: true, message: 'Task retrieved successfully', data });
  } catch (error) { next(error); }
};

export const createTask = async (req, res, next) => {
  try {
    const error = validateTask(req.body);
    if (error) return res.status(400).json({ success: false, message: 'Unable to create task', error });
    const data = await taskService.createTask(req.user._id, req.body);
    res.status(201).json({ success: true, message: 'Task created successfully', data });
  } catch (error) { next(error); }
};

export const updateTask = async (req, res, next) => {
  try {
    if (req.body.title !== undefined && (!req.body.title || !req.body.title.trim())) {
      const error = 'Task name is required';
      return res.status(400).json({ success: false, message: 'Unable to update task', error });
    }
    if (req.body.description !== undefined && (!req.body.description || !String(req.body.description).trim())) {
      const error = 'Task description is required';
      if (error) return res.status(400).json({ success: false, message: 'Unable to update task', error });
    }
    const data = await taskService.updateTask(req.user._id, req.params.id, req.body);
    res.json({ success: true, message: 'Task updated successfully', data });
  } catch (error) { next(error); }
};

export const updateTaskStatus = async (req, res, next) => {
  try {
    const data = await taskService.updateTaskStatus(req.user._id, req.params.id, req.body.status);
    res.json({ success: true, message: 'Task status updated successfully', data });
  } catch (error) { next(error); }
};

export const deleteTask = async (req, res, next) => {
  try {
    await taskService.deleteTask(req.user._id, req.params.id);
    res.json({ success: true, message: 'Task deleted successfully', data: {} });
  } catch (error) { next(error); }
};
