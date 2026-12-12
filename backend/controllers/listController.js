import * as listService from '../services/listService.js';

export const getLists = async (req, res, next) => {
  try {
    const data = await listService.getLists(req.user._id);
    res.json({ success: true, message: 'Lists retrieved successfully', data });
  } catch (error) { next(error); }
};

export const createList = async (req, res, next) => {
  try {
    const data = await listService.createList(req.user._id, req.body.name);
    res.status(201).json({ success: true, message: 'List created successfully', data });
  } catch (error) { next(error); }
};

export const updateList = async (req, res, next) => {
  try {
    const data = await listService.updateList(req.user._id, req.params.id, req.body.name);
    res.json({ success: true, message: 'List updated successfully', data });
  } catch (error) { next(error); }
};

export const deleteList = async (req, res, next) => {
  try {
    await listService.deleteList(req.user._id, req.params.id);
    res.json({ success: true, message: 'List deleted successfully', data: {} });
  } catch (error) { next(error); }
};
