import express from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { createTask, deleteTask, getTask, getTasks, updateTask, updateTaskStatus } from '../controllers/taskController.js';

const router = express.Router();
router.use(authMiddleware);
router.get('/', getTasks);
router.get('/:id', getTask);
router.post('/', createTask);
router.put('/:id', updateTask);
router.patch('/:id/status', updateTaskStatus);
router.delete('/:id', deleteTask);

export default router;
