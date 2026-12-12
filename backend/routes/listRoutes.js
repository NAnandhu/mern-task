import express from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { createList, deleteList, getLists, updateList } from '../controllers/listController.js';

const router = express.Router();
router.use(authMiddleware);
router.get('/', getLists);
router.post('/', createList);
router.put('/:id', updateList);
router.delete('/:id', deleteList);

export default router;
